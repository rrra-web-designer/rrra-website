"use client"

import { useRef, useState, useEffect } from "react"
import Link from "next/link"
import sendIcon from "@iconify-icons/ph/arrow-up"
import chatIcon from "@iconify-icons/ph/chat-circle-dots"
import { PhosphorIcon } from "@/components/phosphor-icon"
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { answers } from "@/lib/chat/faq"
import { routeMessage } from "@/lib/chat/router"

type Exchange = { question: string; answer: ReturnType<typeof routeMessage> }

export function SimpleFabChat() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<Exchange[]>([])
  const [draft, setDraft] = useState("")
  const history = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (history.current) history.current.scrollTop = history.current.scrollHeight
  }, [messages, open])

  function ask(question: string, answer = routeMessage(question)) {
    setMessages((previous) => [...previous, { question, answer }])
    setDraft("")
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger className="concierge" aria-label="Open RRRA Concierge" title="RRRA Concierge">
        <PhosphorIcon icon={chatIcon} size={23} />
      </DialogTrigger>
      <DialogContent
        className="chat-panel translate-x-0 translate-y-0"
        aria-describedby={undefined}
        onOpenAutoFocus={(e) => {
          e.preventDefault()
          history.current?.focus()
        }}
      >
        <DialogTitle>RRRA Concierge</DialogTitle>
        <div className="chat-scroll" ref={history} tabIndex={0} aria-label="Conversation">
          <p>Choose a topic or ask about residence.</p>
          <div className="prompts">
            {Object.values(answers)
              .filter(([label]) => label)
              .map((answer) => (
                <button key={answer[0]} onClick={() => ask(answer[0], answer)}>
                  {answer[0]}
                </button>
              ))}
          </div>
          <div aria-live="polite">
            {messages.map(({ question, answer }, i) => (
              <div key={i} className="exchange">
                <p>{question}</p>
                <div>
                  {answer[1]}
                  <Link href={answer[2]} onClick={() => setOpen(false)}>
                    {answer[3]}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault()
            if (draft.trim()) ask(draft.trim())
          }}
        >
          <Input
            aria-label="Message"
            placeholder="Ask about residence…"
            value={draft}
            maxLength={500}
            onChange={(e) => setDraft(e.target.value)}
          />
          <button type="submit" aria-label="Send message" disabled={!draft.trim()}>
            <PhosphorIcon icon={sendIcon} size={20} />
          </button>
        </form>
      </DialogContent>
    </Dialog>
  )
}
