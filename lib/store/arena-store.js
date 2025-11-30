import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useArenaStore = create(
  persist(
    (set, get) => ({
      // Models state
      models: [
        { 
          id: 1, 
          name: 'GPT-4 Turbo', 
          provider: 'OpenAI', 
          status: 'ready', 
          rating: 1245,
          winRate: 72,
          category: 'commercial',
          capabilities: [
            { type: 'reasoning', name: 'Logical Reasoning' },
            { type: 'speed', name: 'Fast Response' },
            { type: 'multilingual', name: 'Multilingual' }
          ],
          parameters: '1.76T',
          contextWindow: '128K',
          strengths: ['Creative writing', 'Complex reasoning', 'Code generation']
        },
        { 
          id: 2, 
          name: 'Claude 3.5 Sonnet', 
          provider: 'Anthropic', 
          status: 'ready', 
          rating: 1180,
          winRate: 68,
          category: 'commercial',
          capabilities: [
            { type: 'reasoning', name: 'Analytical Thinking' },
            { type: 'safety', name: 'Constitutional AI' },
            { type: 'transparency', name: 'Chain of Thought' }
          ],
          parameters: 'Unknown',
          contextWindow: '200K',
          strengths: ['Ethical reasoning', 'Document analysis', 'Long context']
        },
        { 
          id: 3, 
          name: 'Gemini Ultra', 
          provider: 'Google', 
          status: 'ready', 
          rating: 1120,
          winRate: 65,
          category: 'commercial',
          capabilities: [
            { type: 'reasoning', name: 'Multimodal Reasoning' },
            { type: 'speed', name: 'Parallel Processing' },
            { type: 'multilingual', name: '100+ Languages' }
          ],
          parameters: 'Unknown',
          contextWindow: '32K',
          strengths: ['Multimodal tasks', 'Code debugging', 'Mathematical reasoning']
        },
        { 
          id: 4, 
          name: 'LLaMA 3 70B', 
          provider: 'Meta', 
          status: 'ready', 
          rating: 1080,
          winRate: 62,
          category: 'open-source',
          capabilities: [
            { type: 'reasoning', name: 'Open Source' },
            { type: 'privacy', name: 'Local Deployment' },
            { type: 'transparency', name: 'Auditable' }
          ],
          parameters: '70B',
          contextWindow: '8K',
          strengths: ['Open source', 'Customizable', 'Research applications']
        },
      ],

      // Battle state
      currentBattle: null,
      battleHistory: [],
      
      // Tournament state
      tournaments: [
        {
          id: 1,
          name: 'Reasoning Championship',
          status: 'active',
          startDate: '2023-11-01',
          endDate: '2023-11-30',
          participants: 8,
          rounds: 3,
          prize: '🏆 Grand Champion Title',
          description: 'Compete in complex reasoning tasks including logic puzzles, mathematical proofs, and analytical challenges.',
          categories: ['reasoning', 'logic', 'math'],
          registered: true
        },
        {
          id: 2,
          name: 'Open Source Showdown',
          status: 'upcoming',
          startDate: '2023-12-01',
          endDate: '2023-12-15',
          participants: 12,
          rounds: 4,
          prize: '🏅 Top 3 Recognition',
          description: 'Battle of the best open-source models in various domains including coding, writing, and general knowledge.',
          categories: ['open-source', 'coding', 'general'],
          registered: false
        }
      ],

      // Prompt library
      prompts: [
        {
          id: 1,
          title: 'Creative Writing Challenge',
          content: 'Write a short story about a robot who discovers emotions for the first time.',
          category: 'creative',
          difficulty: 'intermediate',
          popularity: 85,
          createdBy: 'System',
          createdAt: '2023-05-15'
        },
        {
          id: 2,
          title: 'Technical Explanation',
          content: 'Explain quantum computing in simple terms as if teaching a 12-year-old.',
          category: 'explanation',
          difficulty: 'beginner',
          popularity: 92,
          createdBy: 'User',
          createdAt: '2023-06-22'
        }
      ],

      // Settings
      settings: {
        theme: 'dark',
        notifications: true,
        autoSave: true,
        privacyMode: false
      },

      // Actions
      addModel: (model) => set((state) => ({
        models: [...state.models, { ...model, id: Date.now() }]
      })),

      updateModel: (id, updates) => set((state) => ({
        models: state.models.map(model => 
          model.id === id ? { ...model, ...updates } : model
        )
      })),

      removeModel: (id) => set((state) => ({
        models: state.models.filter(model => model.id !== id)
      })),

      startBattle: (modelIds, prompt) => set((state) => ({
        currentBattle: {
          id: Date.now(),
          modelIds,
          prompt,
          startTime: new Date().toISOString(),
          status: 'running'
        }
      })),

      completeBattle: (battleResult) => set((state) => ({
        currentBattle: null,
        battleHistory: [...state.battleHistory, battleResult]
      })),

      updateSettings: (newSettings) => set((state) => ({
        settings: { ...state.settings, ...newSettings }
      })),

      addPrompt: (prompt) => set((state) => ({
        prompts: [...state.prompts, { ...prompt, id: Date.now() }]
      })),

      removePrompt: (id) => set((state) => ({
        prompts: state.prompts.filter(prompt => prompt.id !== id)
      }))
    }),
    {
      name: 'arena-storage', // name of the item in the storage (must be unique)
      partialize: (state) => ({
        models: state.models,
        battleHistory: state.battleHistory,
        tournaments: state.tournaments,
        prompts: state.prompts,
        settings: state.settings
      }),
    }
  )
);

export default useArenaStore;