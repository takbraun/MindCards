import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, Shield } from "lucide-react";

export default function Privacy() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-sidebar">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-3" data-testid="link-home">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-secondary to-purple-600 flex items-center justify-center">
                <Shield className="w-4 h-4 text-white" />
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
          <h1 className="text-4xl font-bold mb-4">Privacy Policy</h1>
          <p className="text-xl text-muted-foreground">
            Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>

        <div className="space-y-8">
          <Card className="bg-card border-border">
            <CardContent className="pt-6">
              <h2 className="text-2xl font-semibold mb-4">1. Information We Collect</h2>
              <h3 className="text-lg font-medium mb-3 text-primary">Personal Information</h3>
              <p className="text-muted-foreground mb-4">
                When you create an account, we collect:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2 mb-6">
                <li>Email address</li>
                <li>Name (first and last name)</li>
                <li>Profile picture (optional)</li>
                <li>Payment information (processed securely by Stripe)</li>
              </ul>
              
              <h3 className="text-lg font-medium mb-3 text-primary">Content Information</h3>
              <p className="text-muted-foreground mb-4">
                We store the content you create on our platform:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2 mb-6">
                <li>Topics, subtopics, and notes you create</li>
                <li>Images and files you upload</li>
                <li>Search queries and AI interactions</li>
                <li>Usage patterns and preferences</li>
              </ul>
              
              <h3 className="text-lg font-medium mb-3 text-primary">Technical Information</h3>
              <p className="text-muted-foreground mb-4">
                We automatically collect certain technical information:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>IP address and device information</li>
                <li>Browser type and version</li>
                <li>Operating system</li>
                <li>Access times and referring URLs</li>
                <li>Application logs and error reports</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardContent className="pt-6">
              <h2 className="text-2xl font-semibold mb-4">2. How We Use Your Information</h2>
              <p className="text-muted-foreground mb-4">
                We use your information to:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2 mb-6">
                <li>Provide and maintain the KnowledgeBase service</li>
                <li>Process AI-powered categorization and search features</li>
                <li>Personalize your experience and provide recommendations</li>
                <li>Process payments and manage subscriptions</li>
                <li>Send service-related communications and updates</li>
                <li>Improve our services through analytics and research</li>
                <li>Ensure platform security and prevent abuse</li>
                <li>Comply with legal obligations</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardContent className="pt-6">
              <h2 className="text-2xl font-semibold mb-4">3. AI Processing and Content Analysis</h2>
              <p className="text-muted-foreground mb-4">
                Our AI systems process your content to provide enhanced features:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2 mb-6">
                <li><strong>Categorization:</strong> AI analyzes your notes and topics to suggest categories and tags</li>
                <li><strong>Search:</strong> AI processes your content to provide intelligent search results and answers</li>
                <li><strong>Connections:</strong> AI identifies relationships between your content to suggest connections</li>
                <li><strong>Moderation:</strong> AI screens content for policy violations and inappropriate material</li>
              </ul>
              <p className="text-muted-foreground mb-4">
                We use OpenAI's API for these features. Your content is processed according to OpenAI's privacy policy and data usage policies. We do not train AI models on your personal content.
              </p>
              <p className="text-muted-foreground">
                You can opt out of AI processing by using the free tier without AI features or contacting us to disable AI features for your account.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardContent className="pt-6">
              <h2 className="text-2xl font-semibold mb-4">4. Information Sharing and Disclosure</h2>
              <p className="text-muted-foreground mb-4">
                We do not sell, trade, or otherwise transfer your personal information to third parties except:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2 mb-6">
                <li><strong>Service Providers:</strong> We share information with trusted third parties who assist us in operating our service (e.g., Stripe for payments, OpenAI for AI features)</li>
                <li><strong>Legal Requirements:</strong> We may disclose information when required by law or to protect our rights, property, or safety</li>
                <li><strong>Business Transfers:</strong> In the event of a merger, acquisition, or sale of assets, user information may be transferred</li>
              </ul>
              <p className="text-muted-foreground">
                We require all third-party service providers to maintain the confidentiality and security of your information.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardContent className="pt-6">
              <h2 className="text-2xl font-semibold mb-4">5. Data Security</h2>
              <p className="text-muted-foreground mb-4">
                We implement industry-standard security measures to protect your information:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2 mb-6">
                <li>Encryption of data in transit and at rest</li>
                <li>Secure server infrastructure with regular security updates</li>
                <li>Access controls and authentication requirements</li>
                <li>Regular security audits and monitoring</li>
                <li>Staff training on data protection and privacy</li>
              </ul>
              <p className="text-muted-foreground">
                While we strive to protect your information, no method of transmission over the internet or electronic storage is 100% secure. We cannot guarantee absolute security.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardContent className="pt-6">
              <h2 className="text-2xl font-semibold mb-4">6. Data Retention</h2>
              <p className="text-muted-foreground mb-4">
                We retain your information for as long as necessary to provide our services and comply with legal obligations:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2 mb-4">
                <li><strong>Account Information:</strong> Retained while your account is active and for 90 days after deletion</li>
                <li><strong>Content:</strong> Retained according to your account settings and for 30 days after deletion for recovery purposes</li>
                <li><strong>Usage Data:</strong> Retained for up to 2 years for analytics and improvement purposes</li>
                <li><strong>Payment Information:</strong> Retained as required by law and payment processors</li>
              </ul>
              <p className="text-muted-foreground">
                You can request deletion of your data at any time by contacting us or using our account deletion feature.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardContent className="pt-6">
              <h2 className="text-2xl font-semibold mb-4">7. Your Rights and Choices</h2>
              <p className="text-muted-foreground mb-4">
                You have the following rights regarding your personal information:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2 mb-6">
                <li><strong>Access:</strong> Request a copy of the personal information we hold about you</li>
                <li><strong>Correction:</strong> Request correction of inaccurate or incomplete information</li>
                <li><strong>Deletion:</strong> Request deletion of your personal information</li>
                <li><strong>Portability:</strong> Request a machine-readable copy of your data</li>
                <li><strong>Restriction:</strong> Request that we limit the processing of your information</li>
                <li><strong>Objection:</strong> Object to certain types of processing</li>
              </ul>
              <p className="text-muted-foreground">
                To exercise these rights, please contact us at{" "}
                <a href="mailto:privacy@knowledgebase.com" className="text-primary hover:underline">
                  privacy@knowledgebase.com
                </a>
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardContent className="pt-6">
              <h2 className="text-2xl font-semibold mb-4">8. Cookies and Tracking</h2>
              <p className="text-muted-foreground mb-4">
                We use cookies and similar technologies to:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2 mb-6">
                <li>Maintain your login session</li>
                <li>Remember your preferences</li>
                <li>Analyze usage patterns and improve our service</li>
                <li>Provide personalized content and features</li>
              </ul>
              <p className="text-muted-foreground">
                You can control cookies through your browser settings, but disabling certain cookies may affect the functionality of our service.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardContent className="pt-6">
              <h2 className="text-2xl font-semibent mb-4">9. Children's Privacy</h2>
              <p className="text-muted-foreground mb-4">
                Our service is not intended for children under 13 years of age. We do not knowingly collect personal information from children under 13. If you are a parent or guardian and believe your child has provided us with personal information, please contact us.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardContent className="pt-6">
              <h2 className="text-2xl font-semibold mb-4">10. International Data Transfers</h2>
              <p className="text-muted-foreground mb-4">
                Your information may be transferred to and processed in countries other than your own. We ensure appropriate safeguards are in place to protect your information in accordance with this privacy policy.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardContent className="pt-6">
              <h2 className="text-2xl font-semibold mb-4">11. Changes to This Privacy Policy</h2>
              <p className="text-muted-foreground mb-4">
                We may update this privacy policy from time to time. We will notify you of material changes by posting the new policy on this page and sending an email notification. Your continued use of the service after such changes constitutes acceptance of the updated policy.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardContent className="pt-6">
              <h2 className="text-2xl font-semibold mb-4">12. Contact Us</h2>
              <p className="text-muted-foreground mb-4">
                If you have any questions about this privacy policy or our privacy practices, please contact us:
              </p>
              <ul className="text-muted-foreground space-y-2">
                <li>Email: <a href="mailto:privacy@knowledgebase.com" className="text-primary hover:underline">privacy@knowledgebase.com</a></li>
                <li>Terms: <Link href="/terms" className="text-primary hover:underline">Terms of Service</Link></li>
                <li>Content Policy: <Link href="/content-policy" className="text-primary hover:underline">Content Policy</Link></li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
