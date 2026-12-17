
import { api } from './api'

export const agentService = {
  // Send a question to the AI Agent
  ask: async (message, websiteContext = {}) => {
    return api.post('/agent/ask', {
      message,
      websiteContext,
    })
  },

  // Retrieve previous conversations
  getHistory: async (conversationId) => {
    return api.get(`/agent/history/${conversationId}`)
  },

  // Start a new conversation
  newConversation: async () => {
    return api.post('/agent/conversation', {})
  },
}
