"use client"

import { motion } from "framer-motion"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqItems = [
  {
    question: "How do I contact support after hours?",
    answer: "For after-hours support, you can use our Emergency & Security line at (613) 520-4444, which is available 24/7. For non-emergency issues, you can also submit a concern through our online form and we'll respond first thing the next business day."
  },
  {
    question: "Where can I find forms?",
    answer: "All forms are available in our Resource Library section above, or you can find them in the Forms section in the footer of our website. Common forms include maintenance requests, guest registration, and room change applications."
  },
  {
    question: "What should I do if I'm locked out of my room?",
    answer: "Contact Campus Security immediately at (613) 520-4444. They can assist you with lockouts 24/7. There may be a fee for lockout services after multiple occurrences, so please keep your key card with you at all times."
  },
  {
    question: "How do I report a maintenance issue?",
    answer: "You can report maintenance issues through our online portal in the Resource Library, by calling the Residence Desk at (613) 520-2600 during business hours, or by visiting the RRRA office in Teraanga Commons."
  },
  {
    question: "Can I have guests stay overnight?",
    answer: "Yes, but all overnight guests must be registered and follow our guest policy. Please review the Guest Policy document in our Resource Library and ensure your guest is registered at the front desk before their stay."
  },
  {
    question: "What mental health resources are available?",
    answer: "We offer various mental health support services including counseling services, peer support programs, and 24/7 crisis support. Visit our Mental Health Resources section or contact our support line for immediate assistance."
  }
]

function hasReducedMotion() {
  if (typeof window !== "undefined") {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches
  }
  return false
}

export function FAQSection() {
  const shouldAnimate = !hasReducedMotion()

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldAnimate ? 0.1 : 0,
        delayChildren: shouldAnimate ? 0.2 : 0
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: shouldAnimate ? 20 : 0 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldAnimate ? 0.5 : 0,
        ease: "easeOut"
      }
    }
  }

  return (
    <section 
      className="max-w-6xl mx-auto px-4 md:px-6 lg:px-8 py-10 md:py-14"
      aria-labelledby="faq-title"
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        className="space-y-8"
      >
        <div className="text-center space-y-4">
          <motion.h2 
            id="faq-title"
            variants={itemVariants}
            className="text-3xl md:text-4xl font-bold text-foreground"
          >
            Frequently Asked Questions
          </motion.h2>
          <motion.p 
            variants={itemVariants}
            className="text-lg text-muted-foreground max-w-2xl mx-auto"
          >
            Quick answers to common questions about residence life and support services
          </motion.p>
        </div>

        <motion.div 
          variants={itemVariants}
          className="max-w-4xl mx-auto"
        >
          <Accordion 
            type="single" 
            collapsible 
            className="space-y-4"
          >
            {faqItems.map((item, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="border-2 border-muted/30 rounded-2xl px-6 hover:border-primary/30 transition-colors duration-300"
              >
                <AccordionTrigger 
                  className="text-left hover:no-underline py-6 text-foreground font-medium hover:text-primary transition-colors duration-300"
                  aria-describedby={`faq-answer-${index}`}
                >
                  {item.question}
                </AccordionTrigger>
                <AccordionContent 
                  id={`faq-answer-${index}`}
                  className="text-muted-foreground leading-relaxed pb-6"
                >
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>

        <motion.div 
          variants={itemVariants}
          className="text-center pt-8"
        >
          <div className="bg-muted/20 rounded-2xl p-8 max-w-2xl mx-auto">
            <h3 className="text-xl font-semibold text-foreground mb-3">
              Still have questions?
            </h3>
            <p className="text-muted-foreground mb-6">
              Can't find the answer you're looking for? Our support team is here to help.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/support/contact"
                className="inline-flex items-center justify-center px-6 py-3 bg-primary text-primary-foreground rounded-xl font-medium hover:bg-primary/90 transition-colors duration-300 focus:outline-2 focus:outline-offset-2 focus:outline-primary"
              >
                Contact Support
              </a>
              <a
                href="tel:+16135204444"
                className="inline-flex items-center justify-center px-6 py-3 border-2 border-primary text-primary rounded-xl font-medium hover:bg-primary/10 transition-colors duration-300 focus:outline-2 focus:outline-offset-2 focus:outline-primary"
              >
                Call Emergency Line
              </a>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}
