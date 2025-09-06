import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, Scale } from "lucide-react";

export default function Terms() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-sidebar">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-3" data-testid="link-home">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-secondary to-purple-600 flex items-center justify-center">
                <Scale className="w-4 h-4 text-white" />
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
          <h1 className="text-4xl font-bold mb-4">Terms of Service</h1>
          <p className="text-xl text-muted-foreground">
            Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>

        <div className="space-y-8">
          <Card className="bg-card border-border">
            <CardContent className="pt-6">
              <h2 className="text-2xl font-semibold mb-4">1. Acceptance of Terms</h2>
              <p className="text-muted-foreground mb-4">
                By accessing and using KnowledgeBase ("the Service"), you accept and agree to be bound by the terms and 
                provision of this agreement. If you do not agree to abide by these terms, please do not use this service.
              </p>
              <p className="text-muted-foreground">
                These Terms of Service apply to all users of the service, including without limitation users who are 
                browsers, vendors, customers, merchants, and/or contributors of content.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardContent className="pt-6">
              <h2 className="text-2xl font-semibold mb-4">2. Description of Service</h2>
              <p className="text-muted-foreground mb-4">
                KnowledgeBase is a knowledge management platform that allows users to organize, categorize, and search 
                their personal knowledge using AI-powered features. The service includes:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>Personal knowledge organization in topics and subtopics</li>
                <li>AI-powered content categorization and search</li>
                <li>Rich text note editing and management</li>
                <li>Content moderation and safety features</li>
                <li>Subscription-based premium features</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardContent className="pt-6">
              <h2 className="text-2xl font-semibold mb-4">3. User Accounts and Registration</h2>
              <p className="text-muted-foreground mb-4">
                To access certain features of the Service, you must register for an account. You agree to:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2 mb-4">
                <li>Provide accurate, current, and complete information during registration</li>
                <li>Maintain and promptly update your account information</li>
                <li>Maintain the security of your password and identification</li>
                <li>Notify us immediately of any unauthorized use of your account</li>
              </ul>
              <p className="text-muted-foreground">
                You are responsible for all activities that occur under your account.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardContent className="pt-6">
              <h2 className="text-2xl font-semibold mb-4">4. Acceptable Use Policy</h2>
              <p className="text-muted-foreground mb-4">
                You agree not to use the Service to:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2 mb-4">
                <li>Upload, post, or transmit any content that is unlawful, harmful, threatening, abusive, harassing, tortious, defamatory, vulgar, obscene, libelous, invasive of another's privacy, hateful, or racially, ethnically, or otherwise objectionable</li>
                <li>Impersonate any person or entity or falsely state or otherwise misrepresent your affiliation with a person or entity</li>
                <li>Upload, post, or transmit any content that infringes any patent, trademark, trade secret, copyright, or other proprietary rights of any party</li>
                <li>Upload, post, or transmit any unsolicited or unauthorized advertising, promotional materials, spam, or any other form of solicitation</li>
                <li>Interfere with or disrupt the Service or servers or networks connected to the Service</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardContent className="pt-6">
              <h2 className="text-2xl font-semibold mb-4">5. Content and Intellectual Property</h2>
              <p className="text-muted-foreground mb-4">
                You retain ownership of all content you submit, post, or display on the Service. By submitting content, you grant us a worldwide, non-exclusive, royalty-free license to use, copy, reproduce, process, adapt, modify, publish, transmit, display, and distribute such content solely for the purpose of providing the Service.
              </p>
              <p className="text-muted-foreground mb-4">
                The Service and its original content, features, and functionality are owned by KnowledgeBase and are protected by international copyright, trademark, patent, trade secret, and other intellectual property laws.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardContent className="pt-6">
              <h2 className="text-2xl font-semibold mb-4">6. AI Content Processing</h2>
              <p className="text-muted-foreground mb-4">
                Our Service uses artificial intelligence to:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2 mb-4">
                <li>Automatically categorize and organize your content</li>
                <li>Provide search and discovery features</li>
                <li>Moderate content for policy violations</li>
                <li>Generate suggestions and insights</li>
              </ul>
              <p className="text-muted-foreground">
                By using the Service, you consent to AI processing of your content for these purposes. We implement appropriate safeguards to protect your privacy and data security during AI processing.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardContent className="pt-6">
              <h2 className="text-2xl font-semibold mb-4">7. Subscription and Billing</h2>
              <p className="text-muted-foreground mb-4">
                The Service offers both free and paid subscription tiers:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2 mb-4">
                <li><strong>Free Tier:</strong> Limited to 25 notes and 10 AI searches per month</li>
                <li><strong>Pro Tier:</strong> Unlimited notes and AI features for $9.99/month or $99/year</li>
              </ul>
              <p className="text-muted-foreground mb-4">
                Subscriptions automatically renew unless cancelled. You may cancel your subscription at any time through your account settings. We offer a 14-day money-back guarantee for new Pro subscriptions.
              </p>
              <p className="text-muted-foreground">
                All fees are non-refundable except as expressly stated in our refund policy.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardContent className="pt-6">
              <h2 className="text-2xl font-semibold mb-4">8. Content Moderation and Termination</h2>
              <p className="text-muted-foreground mb-4">
                We reserve the right to review, moderate, and remove any content that violates these terms or our community guidelines. We use automated systems and human review to enforce our policies.
              </p>
              <p className="text-muted-foreground mb-4">
                We may suspend or terminate your account if you violate these terms, without notice or liability. Upon termination, your right to use the Service will cease immediately.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardContent className="pt-6">
              <h2 className="text-2xl font-semibold mb-4">9. Privacy and Data Protection</h2>
              <p className="text-muted-foreground mb-4">
                Your privacy is important to us. Please review our{" "}
                <Link href="/privacy" className="text-primary hover:underline">Privacy Policy</Link>{" "}
                to understand how we collect, use, and protect your information.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardContent className="pt-6">
              <h2 className="text-2xl font-semibold mb-4">10. Disclaimer of Warranties</h2>
              <p className="text-muted-foreground mb-4">
                THE SERVICE IS PROVIDED ON AN "AS IS" AND "AS AVAILABLE" BASIS. WE EXPRESSLY DISCLAIM ALL WARRANTIES OF ANY KIND, WHETHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT.
              </p>
              <p className="text-muted-foreground">
                We do not warrant that the Service will be uninterrupted, secure, or error-free.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardContent className="pt-6">
              <h2 className="text-2xl font-semibold mb-4">11. Limitation of Liability</h2>
              <p className="text-muted-foreground mb-4">
                IN NO EVENT SHALL KNOWLEDGEBASE BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, INCLUDING WITHOUT LIMITATION, LOSS OF PROFITS, DATA, USE, GOODWILL, OR OTHER INTANGIBLE LOSSES, RESULTING FROM YOUR USE OF THE SERVICE.
              </p>
              <p className="text-muted-foreground">
                Our total liability to you for all claims arising from the use of the Service shall not exceed the amount you paid us in the 12 months preceding the claim.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardContent className="pt-6">
              <h2 className="text-2xl font-semibold mb-4">12. Changes to Terms</h2>
              <p className="text-muted-foreground mb-4">
                We reserve the right to modify these terms at any time. We will notify users of material changes via email or through the Service. Your continued use of the Service after such modifications constitutes acceptance of the updated terms.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardContent className="pt-6">
              <h2 className="text-2xl font-semibold mb-4">13. Contact Information</h2>
              <p className="text-muted-foreground">
                If you have any questions about these Terms of Service, please contact us at{" "}
                <a href="mailto:legal@knowledgebase.com" className="text-primary hover:underline">
                  legal@knowledgebase.com
                </a>
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
