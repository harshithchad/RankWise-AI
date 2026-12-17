
import { api } from './api'

export const memoryService = {
  // RETAIN: Save a new SEO experience
  retain: async (memory) => {
    return api.post('/memory/retain', memory)
  },

  // RECALL: Retrieve relevant past SEO experiences
  recall: async (query) => {
    return api.post('/memory/recall', {
      query,
    })
  },

  // REFLECT: Identify patterns from previous experiences
  reflect: async (context) => {
    return api.post('/memory/reflect', {
      context,
    })
  },

  // Retrieve all saved memories
  getAll: async () => {
    return api.get('/memory')
  },
}
