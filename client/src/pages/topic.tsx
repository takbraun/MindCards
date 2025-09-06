import { useEffect, useState } from "react";
import { useParams } from "wouter";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import { apiRequest } from "@/lib/queryClient";
import { Sidebar } from "@/components/layout/sidebar";
import { TopBar } from "@/components/layout/topbar";
import { NoteEditor } from "@/components/editor/note-editor";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Plus, Edit3, Trash2, FileText, FolderPlus, Play, ChevronRight } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const subtopicSchema = z.object({
  title: z.string().min(1, "Title is required").max(255, "Title too long"),
  description: z.string().optional(),
  topicId: z.string(),
});

const noteSchema = z.object({
  title: z.string().min(1, "Title is required").max(255, "Title too long"),
  content: z.string().min(1, "Content is required"),
  topicId: z.string().optional(),
  subtopicId: z.string().optional(),
});

interface Topic {
  id: string;
  title: string;
  description?: string;
  imageUrl?: string;
  color?: string;
  createdAt: string;
  updatedAt: string;
}

interface Subtopic {
  id: string;
  title: string;
  description?: string;
  order: number;
  createdAt: string;
  updatedAt: string;
}

interface Note {
  id: string;
  title: string;
  content: string;
  subtopicId?: string;
  topicId?: string;
  createdAt: string;
  updatedAt: string;
}

export default function TopicPage() {
  const { id } = useParams<{ id: string }>();
  const { toast } = useToast();
  const { isAuthenticated, isLoading: authLoading } = useAuth();
  const queryClient = useQueryClient();
  
  const [isSubtopicDialogOpen, setIsSubtopicDialogOpen] = useState(false);
  const [isNoteDialogOpen, setIsNoteDialogOpen] = useState(false);
  const [selectedSubtopicId, setSelectedSubtopicId] = useState<string | null>(null);
  const [editingNote, setEditingNote] = useState<Note | null>(null);

  // Redirect if not authenticated
  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      toast({
        title: "Unauthorized",
        description: "You are logged out. Logging in again...",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
      return;
    }
  }, [isAuthenticated, authLoading, toast]);

  // Fetch topic data
  const { data: topic, isLoading: topicLoading, error: topicError } = useQuery<Topic>({
    queryKey: ["/api/topics", id],
    retry: false,
    enabled: !!id,
  });

  // Fetch subtopics
  const { data: subtopics = [] } = useQuery<Subtopic[]>({
    queryKey: ["/api/topics", id, "subtopics"],
    retry: false,
    enabled: !!id,
  });

  // Fetch notes
  const { data: notes = [] } = useQuery<Note[]>({
    queryKey: ["/api/notes"],
    retry: false,
    enabled: !!id,
  });

  // Forms
  const subtopicForm = useForm<z.infer<typeof subtopicSchema>>({
    resolver: zodResolver(subtopicSchema),
    defaultValues: {
      title: "",
      description: "",
      topicId: id || "",
    },
  });

  const noteForm = useForm<z.infer<typeof noteSchema>>({
    resolver: zodResolver(noteSchema),
    defaultValues: {
      title: "",
      content: "",
      topicId: id || "",
    },
  });

  // Mutations
  const createSubtopicMutation = useMutation({
    mutationFn: async (data: z.infer<typeof subtopicSchema>) => {
      const response = await apiRequest("POST", "/api/subtopics", data);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/topics", id, "subtopics"] });
      setIsSubtopicDialogOpen(false);
      subtopicForm.reset();
      toast({
        title: "Success",
        description: "Subtopic created successfully",
      });
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Error",
        description: "Failed to create subtopic",
        variant: "destructive",
      });
    },
  });

  const createNoteMutation = useMutation({
    mutationFn: async (data: z.infer<typeof noteSchema>) => {
      const response = await apiRequest("POST", "/api/notes", data);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/notes"] });
      setIsNoteDialogOpen(false);
      setEditingNote(null);
      noteForm.reset();
      toast({
        title: "Success",
        description: editingNote ? "Note updated successfully" : "Note created successfully",
      });
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      
      if (error.message.includes("Note limit reached")) {
        toast({
          title: "Upgrade Required",
          description: "You've reached the free tier limit. Upgrade to Pro for unlimited notes.",
          variant: "destructive",
        });
        return;
      }
      
      toast({
        title: "Error",
        description: "Failed to save note",
        variant: "destructive",
      });
    },
  });

  // Handle form submissions
  const onCreateSubtopic = (data: z.infer<typeof subtopicSchema>) => {
    createSubtopicMutation.mutate(data);
  };

  const onSaveNote = (data: z.infer<typeof noteSchema>) => {
    if (selectedSubtopicId) {
      data.subtopicId = selectedSubtopicId;
      data.topicId = undefined;
    }
    createNoteMutation.mutate(data);
  };

  // Handle note creation for specific subtopic
  const handleCreateNoteForSubtopic = (subtopicId: string) => {
    setSelectedSubtopicId(subtopicId);
    setIsNoteDialogOpen(true);
    noteForm.reset({
      title: "",
      content: "",
      subtopicId,
    });
  };

  // Handle direct topic note creation
  const handleCreateTopicNote = () => {
    setSelectedSubtopicId(null);
    setIsNoteDialogOpen(true);
    noteForm.reset({
      title: "",
      content: "",
      topicId: id,
    });
  };

  // Filter notes by subtopic or direct topic notes
  const getNotesForSubtopic = (subtopicId: string) => {
    return notes.filter(note => note.subtopicId === subtopicId);
  };

  const getDirectTopicNotes = () => {
    return notes.filter(note => note.topicId === id && !note.subtopicId);
  };

  if (authLoading || topicLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  if (topicError || !topic) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="max-w-md">
          <CardContent className="pt-6 text-center">
            <h1 className="text-xl font-semibold mb-2">Topic Not Found</h1>
            <p className="text-muted-foreground mb-4">The topic you're looking for doesn't exist or you don't have permission to view it.</p>
            <Button onClick={() => window.history.back()}>Go Back</Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const getPlaceholderImage = (title: string) => {
    const hash = title.split('').reduce((a, b) => {
      a = ((a << 5) - a) + b.charCodeAt(0);
      return a & a;
    }, 0);
    
    const colors = [
      'bg-gradient-to-br from-blue-500 to-purple-600',
      'bg-gradient-to-br from-green-500 to-teal-600',
      'bg-gradient-to-br from-orange-500 to-red-600',
      'bg-gradient-to-br from-purple-500 to-pink-600',
      'bg-gradient-to-br from-indigo-500 to-blue-600',
      'bg-gradient-to-br from-yellow-500 to-orange-600',
    ];
    
    return colors[Math.abs(hash) % colors.length];
  };

  return (
    <div className="flex h-screen overflow-hidden bg-background text-foreground">
      <Sidebar />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <TopBar />
        
        <main className="flex-1 overflow-y-auto">
          {/* Topic Header */}
          <div className="bg-gradient-to-b from-card to-background p-8">
            <div className="flex items-end space-x-6">
              <div className={`w-48 h-48 rounded-lg shadow-xl flex items-center justify-center ${!topic.imageUrl ? getPlaceholderImage(topic.title) : ''}`}>
                {topic.imageUrl ? (
                  <img 
                    src={topic.imageUrl} 
                    alt={topic.title}
                    className="w-full h-full object-cover rounded-lg"
                  />
                ) : (
                  <span className="text-white text-6xl font-bold">
                    {topic.title.charAt(0).toUpperCase()}
                  </span>
                )}
              </div>
              
              <div className="flex-1">
                <p className="text-sm font-medium text-muted-foreground uppercase tracking-wide mb-2">
                  Topic
                </p>
                <h1 className="text-4xl md:text-6xl font-bold mb-4 text-white">
                  {topic.title}
                </h1>
                {topic.description && (
                  <p className="text-lg text-muted-foreground mb-6">
                    {topic.description}
                  </p>
                )}
                <div className="flex items-center space-x-4">
                  <Button 
                    size="lg"
                    className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-8"
                    data-testid="button-play-topic"
                  >
                    <Play className="w-5 h-5 mr-2 ml-1" />
                    Explore
                  </Button>
                  <Button 
                    variant="outline" 
                    size="lg"
                    onClick={() => setIsSubtopicDialogOpen(true)}
                    data-testid="button-add-subtopic"
                  >
                    <FolderPlus className="w-5 h-5 mr-2" />
                    Add Subtopic
                  </Button>
                  <Button 
                    variant="outline" 
                    size="lg"
                    onClick={handleCreateTopicNote}
                    data-testid="button-add-note"
                  >
                    <Plus className="w-5 h-5 mr-2" />
                    Add Note
                  </Button>
                </div>
              </div>
            </div>
          </div>

          <div className="p-8">
            {/* Direct Topic Notes */}
            {getDirectTopicNotes().length > 0 && (
              <section className="mb-8">
                <h2 className="text-2xl font-bold mb-4">Notes</h2>
                <div className="space-y-2">
                  {getDirectTopicNotes().map((note, index) => (
                    <div 
                      key={note.id}
                      className="flex items-center space-x-4 p-3 hover:bg-muted rounded-lg group cursor-pointer"
                      data-testid={`note-${note.id}`}
                    >
                      <div className="flex items-center space-x-3 text-muted-foreground text-sm w-12">
                        <span>{index + 1}</span>
                      </div>
                      <div className="flex-1">
                        <h3 className="text-white font-medium">{note.title}</h3>
                        <p className="text-muted-foreground text-sm line-clamp-1">
                          {note.content.replace(/<[^>]*>/g, '').substring(0, 100)}
                        </p>
                      </div>
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                        <Button 
                          size="sm" 
                          variant="ghost"
                          onClick={() => {
                            setEditingNote(note);
                            setIsNoteDialogOpen(true);
                            noteForm.reset({
                              title: note.title,
                              content: note.content,
                              topicId: note.topicId,
                              subtopicId: note.subtopicId,
                            });
                          }}
                          data-testid={`button-edit-note-${note.id}`}
                        >
                          <Edit3 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Subtopics */}
            {subtopics.length > 0 && (
              <section>
                <h2 className="text-2xl font-bold mb-6">Subtopics</h2>
                <div className="space-y-6">
                  {subtopics.map((subtopic) => {
                    const subtopicNotes = getNotesForSubtopic(subtopic.id);
                    return (
                      <Card key={subtopic.id} className="bg-card border-border">
                        <CardContent className="p-6">
                          <div className="flex items-center justify-between mb-4">
                            <div>
                              <h3 className="text-xl font-semibold text-white mb-1">
                                {subtopic.title}
                              </h3>
                              {subtopic.description && (
                                <p className="text-muted-foreground">
                                  {subtopic.description}
                                </p>
                              )}
                            </div>
                            <Button
                              onClick={() => handleCreateNoteForSubtopic(subtopic.id)}
                              size="sm"
                              variant="outline"
                              data-testid={`button-add-note-subtopic-${subtopic.id}`}
                            >
                              <Plus className="w-4 h-4 mr-2" />
                              Add Note
                            </Button>
                          </div>
                          
                          {subtopicNotes.length > 0 ? (
                            <div className="space-y-2">
                              {subtopicNotes.map((note, index) => (
                                <div 
                                  key={note.id}
                                  className="flex items-center space-x-4 p-3 hover:bg-muted rounded-lg group cursor-pointer"
                                  data-testid={`subtopic-note-${note.id}`}
                                >
                                  <div className="flex items-center space-x-3 text-muted-foreground text-sm w-12">
                                    <span>{index + 1}</span>
                                  </div>
                                  <div className="flex-1">
                                    <h4 className="text-white font-medium">{note.title}</h4>
                                    <p className="text-muted-foreground text-sm line-clamp-1">
                                      {note.content.replace(/<[^>]*>/g, '').substring(0, 100)}
                                    </p>
                                  </div>
                                  <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                                    <Button 
                                      size="sm" 
                                      variant="ghost"
                                      onClick={() => {
                                        setEditingNote(note);
                                        setIsNoteDialogOpen(true);
                                        noteForm.reset({
                                          title: note.title,
                                          content: note.content,
                                          topicId: note.topicId,
                                          subtopicId: note.subtopicId,
                                        });
                                      }}
                                      data-testid={`button-edit-subtopic-note-${note.id}`}
                                    >
                                      <Edit3 className="w-4 h-4" />
                                    </Button>
                                  </div>
                                </div>
                              ))}
                            </div>
                          ) : (
                            <div className="text-center py-8 text-muted-foreground">
                              <FileText className="w-12 h-12 mx-auto mb-4 opacity-50" />
                              <p>No notes yet in this subtopic</p>
                              <Button 
                                variant="link" 
                                onClick={() => handleCreateNoteForSubtopic(subtopic.id)}
                                className="text-primary"
                                data-testid={`button-create-first-note-${subtopic.id}`}
                              >
                                Create the first note
                              </Button>
                            </div>
                          )}
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              </section>
            )}

            {/* Empty State */}
            {subtopics.length === 0 && getDirectTopicNotes().length === 0 && (
              <div className="text-center py-16">
                <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mx-auto mb-6">
                  <FolderPlus className="w-12 h-12 text-muted-foreground" />
                </div>
                <h3 className="text-2xl font-semibold mb-2">Start Organizing</h3>
                <p className="text-muted-foreground mb-8 max-w-md mx-auto">
                  Add subtopics to organize your knowledge, or create notes directly in this topic.
                </p>
                <div className="flex justify-center space-x-4">
                  <Button onClick={() => setIsSubtopicDialogOpen(true)} data-testid="button-create-subtopic">
                    <FolderPlus className="w-4 h-4 mr-2" />
                    Create Subtopic
                  </Button>
                  <Button variant="outline" onClick={handleCreateTopicNote} data-testid="button-create-note">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Note
                  </Button>
                </div>
              </div>
            )}
          </div>
        </main>
      </div>

      {/* Create Subtopic Dialog */}
      <Dialog open={isSubtopicDialogOpen} onOpenChange={setIsSubtopicDialogOpen}>
        <DialogContent className="bg-card border-border" data-testid="dialog-create-subtopic">
          <DialogHeader>
            <DialogTitle className="text-white">Create Subtopic</DialogTitle>
          </DialogHeader>
          <Form {...subtopicForm}>
            <form onSubmit={subtopicForm.handleSubmit(onCreateSubtopic)} className="space-y-4">
              <FormField
                control={subtopicForm.control}
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-white">Title</FormLabel>
                    <FormControl>
                      <Input 
                        {...field} 
                        className="bg-input border-border text-white"
                        placeholder="Enter subtopic title"
                        data-testid="input-subtopic-title"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={subtopicForm.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-white">Description (Optional)</FormLabel>
                    <FormControl>
                      <Textarea 
                        {...field} 
                        className="bg-input border-border text-white"
                        placeholder="Describe this subtopic"
                        rows={3}
                        data-testid="textarea-subtopic-description"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="flex justify-end space-x-2">
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={() => setIsSubtopicDialogOpen(false)}
                  data-testid="button-cancel-subtopic"
                >
                  Cancel
                </Button>
                <Button 
                  type="submit"
                  disabled={createSubtopicMutation.isPending}
                  data-testid="button-save-subtopic"
                >
                  {createSubtopicMutation.isPending ? "Creating..." : "Create Subtopic"}
                </Button>
              </div>
            </form>
          </Form>
        </DialogContent>
      </Dialog>

      {/* Create/Edit Note Dialog */}
      <Dialog open={isNoteDialogOpen} onOpenChange={setIsNoteDialogOpen}>
        <DialogContent className="bg-card border-border max-w-4xl" data-testid="dialog-create-note">
          <DialogHeader>
            <DialogTitle className="text-white">
              {editingNote ? "Edit Note" : "Create Note"}
            </DialogTitle>
          </DialogHeader>
          <Form {...noteForm}>
            <form onSubmit={noteForm.handleSubmit(onSaveNote)} className="space-y-4">
              <FormField
                control={noteForm.control}
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-white">Title</FormLabel>
                    <FormControl>
                      <Input 
                        {...field} 
                        className="bg-input border-border text-white"
                        placeholder="Enter note title"
                        data-testid="input-note-title"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={noteForm.control}
                name="content"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-white">Content</FormLabel>
                    <FormControl>
                      <NoteEditor
                        content={field.value}
                        onChange={field.onChange}
                        placeholder="Start writing your note..."
                        data-testid="editor-note-content"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="flex justify-end space-x-2">
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={() => {
                    setIsNoteDialogOpen(false);
                    setEditingNote(null);
                  }}
                  data-testid="button-cancel-note"
                >
                  Cancel
                </Button>
                <Button 
                  type="submit"
                  disabled={createNoteMutation.isPending}
                  data-testid="button-save-note"
                >
                  {createNoteMutation.isPending ? "Saving..." : editingNote ? "Update Note" : "Create Note"}
                </Button>
              </div>
            </form>
          </Form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
