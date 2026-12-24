"use client"

import { useReducedMotion } from "@/lib/use-reduced-motion"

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
    answer: "For a campus emergency, call Campus Safety at (613) 520-4444. For other residence questions, contact the Residence Desk at (613) 520-5609."
  },
  {
    question: "Where can I find forms?",
    answer: "Check the residence policies in the Resource Library. Contact the Residence Desk for help finding a specific form."
  },
  {
    question: "What should I do if I'm locked out of my room?",
    answer: "Contact the Residence Desk at (613) 520-5609 for lockout assistance."
  },
  {
    question: "How do I report a maintenance issue?",
    answer: "Contact the Residence Desk at (613) 520-5609 for help submitting a maintenance request."
  },
  {
    question: "Can I have guests stay overnight?",
    answer: "Check the current guest policy under Residence Standards in the Resource Library before arranging a visit."
  },
  {
    question: "What mental health resources are available?",
    answer: "We offer various mental health support services including counseling services, peer support programs, and 24/7 crisis support. Visit our Mental Health Resources section or contact our support line for immediate assistance."
  }
]

export function FAQSection() {
  const shouldAnimate = !useReducedMotion()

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
        ease: "easeOut" as const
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
              Can’t find the answer you’re looking for? Our support team is here to help.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="mailto:info@rrra.ca"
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
