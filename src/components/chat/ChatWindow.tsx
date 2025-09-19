"use client"

import { useState, useEffect, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X, Send, Bot, User } from "lucide-react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { ScrollArea } from "@/components/ui/scroll-area"
import { routeMessage, getFollowUpSuggestions } from "@/lib/chat/router"
import { commonQuestions, welcomeMessage } from "@/lib/chat/faq"

interface Message {
  id: string
  content: string
  sender: 'user' | 'bot'
  timestamp: Date
}

interface ChatWindowProps {
  isOpen: boolean
  onClose: () => void
  isMobile?: boolean
}

function hasReducedMotion() {
  if (typeof window !== "undefined") {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches
  }
  return false
}

export function ChatWindow({ isOpen, onClose, isMobile = false }: ChatWindowProps) {
  const [messages, setMessages] = useState<Message[]>([])
  const [inputValue, setInputValue] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [hasWelcomed, setHasWelcomed] = useState(false)
  

  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const shouldAnimate = !hasReducedMotion()

  // Send welcome message on first open
  useEffect(() => {
    if (isOpen && !hasWelcomed) {
      const welcomeMsg: Message = {
        id: `welcome-${Date.now()}`,
        content: welcomeMessage,
        sender: 'bot',
        timestamp: new Date()
      }
      setMessages([welcomeMsg])
      setHasWelcomed(true)
    }
  }, [isOpen, hasWelcomed])

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    // Use a small delay to ensure the DOM is updated before scrolling
    const timer = setTimeout(() => {
      messagesEndRef.current?.scrollIntoView({ 
        behavior: "smooth",
        block: "end",
        inline: "nearest" 
      })
    }, 100)
    
    return () => clearTimeout(timer)
  }, [messages])

  // Additional scroll on loading state change to ensure bot responses are visible
  useEffect(() => {
    if (!isLoading) {
      const timer = setTimeout(() => {
        messagesEndRef.current?.scrollIntoView({ 
          behavior: "smooth",
          block: "end",
          inline: "nearest" 
        })
      }, 200)
      
      return () => clearTimeout(timer)
    }
  }, [isLoading])

  // Focus textarea when opened
  useEffect(() => {
    if (isOpen && textareaRef.current) {
      const timer = setTimeout(() => textareaRef.current?.focus(), 100)
      return () => clearTimeout(timer)
    }
  }, [isOpen])

  const handleSendMessage = async () => {
    if (!inputValue.trim() || isLoading) return

    const userMessage: Message = {
      id: `user-${Date.now()}`,
      content: inputValue.trim(),
      sender: 'user',
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setInputValue("")
    setIsLoading(true)

    // Simulate slight delay for more natural feel
    setTimeout(() => {
      const response = routeMessage(userMessage.content)
      const botMessage: Message = {
        id: `bot-${Date.now()}`,
        content: response.answer,
        sender: 'bot',
        timestamp: new Date()
      }

      setMessages(prev => [...prev, botMessage])
      setIsLoading(false)
      
      // Extra scroll to ensure bot response is visible
      setTimeout(() => {
        messagesEndRef.current?.scrollIntoView({ 
          behavior: "smooth",
          block: "end",
          inline: "nearest" 
        })
      }, 100)
    }, 300)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  const handleQuestionSelect = (question: string) => {
    // Add user message for the selected question
    const userMessage: Message = {
      id: `user-${Date.now()}`,
      content: question,
      sender: 'user',
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setIsLoading(true)

    // Get response for the selected question
    setTimeout(() => {
      const response = routeMessage(question)
      const botMessage: Message = {
        id: `bot-${Date.now()}`,
        content: response.answer,
        sender: 'bot',
        timestamp: new Date()
      }

      setMessages(prev => [...prev, botMessage])
      setIsLoading(false)
    }, 300)
  }

  const messageVariants = {
    hidden: { opacity: 0, y: 10, scale: 0.95 },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: { duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }
    }
  }

  const ChatContent = () => (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
            <Bot className="h-4 w-4 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">RRRA Concierge</h3>
            <p className="text-sm text-muted-foreground">Quick answers about residence life</p>
          </div>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={onClose}
          className="h-8 w-8"
          aria-label="Close chat"
        >
          <X className="h-4 w-4" />
        </Button>
      </div>

      {/* Messages */}
      <ScrollArea className="flex-1 p-4 min-h-0">
        <div className="space-y-4 pb-4">
          <AnimatePresence>
            {messages.map((message, index) => (
              <motion.div
                key={message.id}
                variants={shouldAnimate ? messageVariants : {}}
                initial={shouldAnimate ? "hidden" : "visible"}
                animate="visible"
                className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className="flex items-start gap-2 max-w-[80%]">
                  {message.sender === 'bot' && (
                    <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center mt-1 shrink-0">
                      <Bot className="h-3 w-3 text-primary" />
                    </div>
                  )}
                  <div
                    className={`px-4 py-3 rounded-2xl shadow-sm max-w-[300px] ${
                      message.sender === 'user'
                        ? 'bg-primary text-primary-foreground rounded-br-md'
                        : 'bg-white text-foreground border border-border rounded-bl-md shadow-md'
                    }`}
                  >
                    <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.content}</p>
                  </div>
                  {message.sender === 'user' && (
                    <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center mt-1 shrink-0">
                      <User className="h-3 w-3 text-primary" />
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Common Questions (shown after welcome) */}
          {messages.length === 1 && messages[0].sender === 'bot' && (
            <motion.div
              variants={shouldAnimate ? messageVariants : {}}
              initial={shouldAnimate ? "hidden" : "visible"}
              animate="visible"
              className="space-y-2 mt-4"
            >
              <p className="text-xs text-muted-foreground mb-3">Select a question:</p>
              <div className="grid grid-cols-1 gap-2">
                {commonQuestions.map((question) => (
                  <Button
                    key={question}
                    variant="outline"
                    size="sm"
                    onClick={() => handleQuestionSelect(question)}
                    className="justify-start text-left h-auto py-2 px-3 text-xs leading-relaxed whitespace-normal"
                  >
                    {question}
                  </Button>
                ))}
              </div>
            </motion.div>
          )}

          {/* Loading indicator */}
          {isLoading && (
            <motion.div
              variants={shouldAnimate ? messageVariants : {}}
              initial={shouldAnimate ? "hidden" : "visible"}
              animate="visible"
              className="flex justify-start"
            >
              <div className="flex items-start gap-2">
                <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center mt-1">
                  <Bot className="h-3 w-3 text-primary" />
                </div>
                <div className="bg-white text-foreground border border-border px-4 py-3 rounded-2xl rounded-bl-md shadow-md">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-bounce" />
                    <div className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                    <div className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </div>
        <div ref={messagesEndRef} />
      </ScrollArea>

      {/* Input */}
      <div className="p-4 border-t border-border bg-muted/30 shrink-0">
        <div className="flex gap-3">
          <Textarea
            ref={textareaRef}
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask about hours, events, support..."
            className="min-h-[44px] max-h-24 resize-none flex-1"
            rows={1}
            disabled={isLoading}
          />
          <Button
            onClick={handleSendMessage}
            disabled={!inputValue.trim() || isLoading}
            size="icon"
            className="h-11 w-11 shrink-0"
            aria-label="Send message"
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  )

  if (!isOpen) return null

  if (isMobile) {
    return (
      <Sheet open={isOpen} onOpenChange={onClose}>
        <SheetContent 
          side="bottom" 
          className="h-[80vh] max-h-[600px] p-0 flex flex-col"
          aria-labelledby="chat-title"
          aria-describedby="chat-description"
        >
          <SheetHeader className="sr-only">
            <SheetTitle id="chat-title">RRRA Chat Assistant</SheetTitle>
          </SheetHeader>
          <div id="chat-description" className="sr-only">
            Chat with RRRA concierge for quick answers about residence life
          </div>
          <ChatContent />
        </SheetContent>
      </Sheet>
    )
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent 
        className="w-[420px] max-w-[90vw] h-[600px] max-h-[85vh] p-0 flex flex-col"
        aria-labelledby="chat-title"
        aria-describedby="chat-description"
      >
        <DialogHeader className="sr-only">
          <DialogTitle id="chat-title">RRRA Chat Assistant</DialogTitle>
        </DialogHeader>
        <div id="chat-description" className="sr-only">
          Chat with RRRA concierge for quick answers about residence life
        </div>
        <ChatContent />
      </DialogContent>
    </Dialog>
  )
}
