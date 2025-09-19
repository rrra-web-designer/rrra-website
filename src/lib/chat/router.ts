import { chatIntents, defaultAnswer, type ChatIntent } from './faq'

export interface ChatResponse {
  answer: string
  intent?: ChatIntent
  confidence: number
}

/**
 * Simple keyword-based intent matching
 * Normalizes input and finds best matching intent based on keyword overlap
 */
export function routeMessage(userMessage: string): ChatResponse {
  // Normalize input: lowercase, remove punctuation, split into words
  const normalizedInput = userMessage
    .toLowerCase()
    .replace(/[^\w\s]/g, ' ')
    .split(/\s+/)
    .filter(word => word.length > 0)

  if (normalizedInput.length === 0) {
    return {
      answer: defaultAnswer,
      confidence: 0
    }
  }

  let bestMatch: ChatIntent | null = null
  let highestScore = 0

  // Check each intent for keyword matches
  for (const intent of chatIntents) {
    let score = 0
    
    // Check how many utterances match the input
    for (const utterance of intent.utterances) {
      const utteranceWords = utterance.toLowerCase().split(/\s+/)
      
      // Count overlapping words
      for (const inputWord of normalizedInput) {
        for (const utteranceWord of utteranceWords) {
          if (inputWord === utteranceWord) {
            score += 1
          } else if (inputWord.includes(utteranceWord) || utteranceWord.includes(inputWord)) {
            // Partial match (e.g., "hour" matches "hours")
            score += 0.5
          }
        }
      }
    }

    // Normalize score by input length to favor more specific matches
    const normalizedScore = score / normalizedInput.length

    if (normalizedScore > highestScore) {
      highestScore = normalizedScore
      bestMatch = intent
    }
  }

  // Return best match if confidence is high enough, otherwise default
  if (bestMatch && highestScore > 0.3) {
    return {
      answer: bestMatch.answer,
      intent: bestMatch,
      confidence: highestScore
    }
  }

  return {
    answer: defaultAnswer,
    confidence: 0
  }
}

/**
 * Get a contextual follow-up based on the current intent
 */
export function getFollowUpSuggestions(intent?: ChatIntent): string[] {
  if (!intent) {
    return ["What are your office hours?", "How do I get involved?", "What events are happening?"]
  }

  switch (intent.id) {
    case "hours":
      return ["Where is your office?", "How do I contact you?"]
    case "contact":
      return ["What are your hours?", "Where is your office?"]
    case "events":
      return ["How do I volunteer?", "What's my house?"]
    case "volunteer":
      return ["What events are happening?", "How do I contact you?"]
    case "support":
      return ["What's the emergency number?", "How do I report a concern?"]
    default:
      return ["What are your hours?", "What events are happening?", "How do I get help?"]
  }
}
