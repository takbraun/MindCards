import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, ShieldCheck, AlertTriangle } from "lucide-react";

export default function ContentPolicy() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-sidebar">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-3" data-testid="link-home">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-secondary to-purple-600 flex items-center justify-center">
                <ShieldCheck className="w-4 h-4 text-white" />
              </div>
              <span className="text-2xl font-bold gradient-text">KnowledgeBase</span>
            </Link>
            <Link href="/" data-testid="link-back">
              <Button variant="ghost" className="text-white hover:text-primary">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to App
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-12 max-w-4xl">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">Content Policy</h1>
          <p className="text-xl text-muted-foreground">
            Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>

        <div className="space-y-8">
          <Card className="bg-card border-primary">
            <CardContent className="pt-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                  <ShieldCheck className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                  <h2 className="text-2xl font-semibold mb-2">Our Commitment to Safety</h2>
                  <p className="text-muted-foreground">
                    KnowledgeBase is committed to providing a safe, respectful, and productive environment for all users. 
                    This Content Policy outlines what content is and isn't allowed on our platform, and how we enforce these guidelines.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardContent className="pt-6">
              <h2 className="text-2xl font-semibold mb-4">1. Prohibited Content</h2>
              <p className="text-muted-foreground mb-4">
                The following types of content are strictly prohibited on KnowledgeBase:
              </p>

              <h3 className="text-lg font-medium mb-3 text-destructive">Sexual Content</h3>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2 mb-6">
                <li>Sexually explicit material, pornography, or graphic sexual content</li>
                <li>Content that sexualizes minors in any way</li>
                <li>Non-consensual intimate imagery</li>
                <li>Content that promotes sexual services or solicitation</li>
              </ul>

              <h3 className="text-lg font-medium mb-3 text-destructive">Violence and Harmful Content</h3>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2 mb-6">
                <li>Graphic violence, gore, or disturbing imagery</li>
                <li>Content that threatens, promotes, or glorifies violence</li>
                <li>Instructions for creating weapons, explosives, or other dangerous items</li>
                <li>Content that promotes self-harm or suicide</li>
                <li>Animal cruelty or abuse</li>
              </ul>

              <h3 className="text-lg font-medium mb-3 text-destructive">Harassment and Hate Speech</h3>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2 mb-6">
                <li>Content that harasses, bullies, or intimidates individuals or groups</li>
                <li>Hate speech targeting individuals based on race, ethnicity, religion, gender, sexual orientation, disability, or other protected characteristics</li>
                <li>Doxxing or sharing personal information without consent</li>
                <li>Content that promotes discrimination or prejudice</li>
              </ul>

              <h3 className="text-lg font-medium mb-3 text-destructive">Illegal Activities</h3>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2 mb-6">
                <li>Content that promotes or facilitates illegal activities</li>
                <li>Drug trafficking or illegal substance abuse content</li>
                <li>Fraud, scams, or financial crimes</li>
                <li>Piracy or copyright infringement</li>
                <li>Identity theft or impersonation</li>
              </ul>

              <h3 className="text-lg font-medium mb-3 text-destructive">Misinformation</h3>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>Deliberately false or misleading information that could cause harm</li>
                <li>Medical misinformation that could endanger health</li>
                <li>Conspiracy theories that promote harmful actions</li>
                <li>False information about emergencies or crises</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardContent className="pt-6">
              <h2 className="text-2xl font-semibold mb-4">2. Content Guidelines</h2>
              <p className="text-muted-foreground mb-4">
                While we encourage free expression and knowledge sharing, please follow these guidelines:
              </p>

              <h3 className="text-lg font-medium mb-3 text-primary">Be Respectful</h3>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2 mb-6">
                <li>Treat all users with respect and courtesy</li>
                <li>Avoid offensive language or personal attacks</li>
                <li>Respect diverse viewpoints and opinions</li>
              </ul>

              <h3 className="text-lg font-medium mb-3 text-primary">Be Authentic</h3>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2 mb-6">
                <li>Share genuine knowledge and experiences</li>
                <li>Cite sources when appropriate</li>
                <li>Don't impersonate others or create fake accounts</li>
              </ul>

              <h3 className="text-lg font-medium mb-3 text-primary">Respect Privacy</h3>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2 mb-6">
                <li>Don't share others' personal information without consent</li>
                <li>Respect confidentiality and privacy</li>
                <li>Be mindful of sensitive information</li>
              </ul>

              <h3 className="text-lg font-medium mb-3 text-primary">Follow Copyright Laws</h3>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>Only share content you have rights to use</li>
                <li>Provide proper attribution for others' work</li>
                <li>Use fair use principles when referencing copyrighted material</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardContent className="pt-6">
              <h2 className="text-2xl font-semibold mb-4">3. AI Content Moderation</h2>
              <p className="text-muted-foreground mb-4">
                We use advanced AI systems to help moderate content and maintain platform safety:
              </p>

              <h3 className="text-lg font-medium mb-3 text-primary">Automated Detection</h3>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2 mb-6">
                <li>AI systems scan all content for policy violations</li>
                <li>Potentially harmful content is flagged for review</li>
                <li>Content that clearly violates policies may be automatically removed</li>
              </ul>

              <h3 className="text-lg font-medium mb-3 text-primary">Human Review</h3>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2 mb-6">
                <li>Flagged content is reviewed by our moderation team</li>
                <li>Complex cases receive additional human oversight</li>
                <li>Appeals are reviewed by human moderators</li>
              </ul>

              <h3 className="text-lg font-medium mb-3 text-primary">Transparency</h3>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>You'll be notified if your content is removed or restricted</li>
                <li>We provide reasons for moderation actions</li>
                <li>You can appeal decisions through our support system</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardContent className="pt-6">
              <h2 className="text-2xl font-semibold mb-4">4. Enforcement Actions</h2>
              <p className="text-muted-foreground mb-4">
                When content violates our policy, we may take the following actions:
              </p>

              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <AlertTriangle className="w-5 h-5 text-yellow-500 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-medium text-yellow-500 mb-1">Warning</h4>
                    <p className="text-muted-foreground text-sm">
                      For minor violations, we may issue a warning and request content modification
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <AlertTriangle className="w-5 h-5 text-orange-500 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-medium text-orange-500 mb-1">Content Removal</h4>
                    <p className="text-muted-foreground text-sm">
                      Violating content will be removed from the platform
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <AlertTriangle className="w-5 h-5 text-red-500 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-medium text-red-500 mb-1">Account Restriction</h4>
                    <p className="text-muted-foreground text-sm">
                      Repeated violations may result in temporary account restrictions
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <AlertTriangle className="w-5 h-5 text-destructive mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-medium text-destructive mb-1">Account Termination</h4>
                    <p className="text-muted-foreground text-sm">
                      Severe or repeated violations may result in permanent account termination
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardContent className="pt-6">
              <h2 className="text-2xl font-semibold mb-4">5. Reporting Violations</h2>
              <p className="text-muted-foreground mb-4">
                If you encounter content that violates our policy, please report it:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2 mb-4">
                <li>Use the report feature available on all content</li>
                <li>Email us at <a href="mailto:report@knowledgebase.com" className="text-primary hover:underline">report@knowledgebase.com</a></li>
                <li>Provide detailed information about the violation</li>
                <li>Include relevant screenshots or links</li>
              </ul>
              <p className="text-muted-foreground">
                We review all reports promptly and take appropriate action. Your reports help keep our community safe.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardContent className="pt-6">
              <h2 className="text-2xl font-semibold mb-4">6. Appeals Process</h2>
              <p className="text-muted-foreground mb-4">
                If you believe your content was removed in error or you disagree with a moderation decision:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2 mb-4">
                <li>Contact our support team at <a href="mailto:appeals@knowledgebase.com" className="text-primary hover:underline">appeals@knowledgebase.com</a></li>
                <li>Include your account information and details about the content</li>
                <li>Explain why you believe the decision was incorrect</li>
                <li>Provide additional context or clarification</li>
              </ul>
              <p className="text-muted-foreground">
                We review all appeals fairly and will reverse decisions when appropriate.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardContent className="pt-6">
              <h2 className="text-2xl font-semibent mb-4">7. Platform Liability</h2>
              <p className="text-muted-foreground mb-4">
                While we work hard to maintain a safe platform, please note:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2 mb-4">
                <li>KnowledgeBase is not liable for user-generated content</li>
                <li>We are not responsible for the accuracy or reliability of user content</li>
                <li>Users are responsible for their own content and interactions</li>
                <li>We reserve the right to remove any content at our discretion</li>
              </ul>
              <p className="text-muted-foreground">
                By using our platform, you agree to follow these guidelines and understand that content moderation is an ongoing process.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardContent className="pt-6">
              <h2 className="text-2xl font-semibold mb-4">8. Policy Updates</h2>
              <p className="text-muted-foreground mb-4">
                We may update this Content Policy as our platform evolves and new challenges emerge. We will notify users of significant changes and provide reasonable notice before new policies take effect.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardContent className="pt-6">
              <h2 className="text-2xl font-semibold mb-4">9. Contact Us</h2>
              <p className="text-muted-foreground mb-4">
                If you have questions about this Content Policy, please contact us:
              </p>
              <ul className="text-muted-foreground space-y-2">
                <li>General questions: <a href="mailto:policy@knowledgebase.com" className="text-primary hover:underline">policy@knowledgebase.com</a></li>
                <li>Report violations: <a href="mailto:report@knowledgebase.com" className="text-primary hover:underline">report@knowledgebase.com</a></li>
                <li>Appeals: <a href="mailto:appeals@knowledgebase.com" className="text-primary hover:underline">appeals@knowledgebase.com</a></li>
                <li>Terms: <Link href="/terms" className="text-primary hover:underline">Terms of Service</Link></li>
                <li>Privacy: <Link href="/privacy" className="text-primary hover:underline">Privacy Policy</Link></li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
