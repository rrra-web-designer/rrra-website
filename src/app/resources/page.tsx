import { Header } from "@/components/header"
import { EssentialResources } from "@/components/essential-resources"
import { ResourceLibrary } from "@/components/resource-library"
import { ProTips } from "@/components/pro-tips"
import { FAQSection } from "@/components/faq-section"
import { EmergencyContacts } from "@/components/emergency-contacts"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { AnimatedSection } from "@/components/apple-page-transition"

export default function ResourcesPage() {
  return (
    <div className="bg-background">
      <Header />
      
      {/* Page Header */}
      <AnimatedSection delay={0}>
        <section className="max-w-6xl mx-auto px-4 md:px-6 lg:px-8 py-10 md:py-14">
          <div className="text-center space-y-6 max-w-4xl mx-auto">
            <Badge variant="outline" className="bg-primary/10 text-primary border-primary/30">
              Resources & Support
            </Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground">
              Resources
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Quick access to support, guides, and forms.
            </p>
          </div>
        </section>
      </AnimatedSection>

      <main role="main">
        {/* Essential Resources Section */}
        <AnimatedSection delay={0.2}>
          <EssentialResources />
        </AnimatedSection>
        
        <Separator className="max-w-6xl mx-auto" />
        
        {/* Resource Library Auto-Slider */}
        <AnimatedSection delay={0.3}>
          <ResourceLibrary />
        </AnimatedSection>
        
        <Separator className="max-w-6xl mx-auto" />
        
        {/* Apple-style Sticky ProTips */}
        <AnimatedSection delay={0.4}>
          <ProTips />
        </AnimatedSection>
        
        <Separator className="max-w-6xl mx-auto" />
        
        {/* FAQ Accordion */}
        <AnimatedSection delay={0.5}>
          <FAQSection />
        </AnimatedSection>
        
        <Separator className="max-w-6xl mx-auto" />
        
        {/* Emergency Contacts - Page Bottom */}
        <AnimatedSection delay={0.6}>
          <EmergencyContacts />
        </AnimatedSection>
      </main>
    </div>
  )
}
