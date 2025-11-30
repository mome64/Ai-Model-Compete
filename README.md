# AI Model Evaluation Arena

A next-generation, highly interactive platform for evaluating and comparing AI models through competitive battles and tournaments.

## Features

### 🎮 Competition Modes

- **Automated Judging Mode**: Scoring powered by an internal evaluator model
- **User Judging Mode**: Manual evaluation with interactive controls
- **Hybrid Judging Mode**: Combines AI scoring + bonus user votes

### 🏆 Model Match Types

- 1v1 Head-to-Head battles
- Multi-model rounds (3–10+ models)
- Tournament brackets (quarter, semi, final)
- League system with points and standings
- Challenge mode: one model vs all others

### 📝 Prompt Selection

- User-selected prompts
- Random generator by category
- Real-world tasks (coding, writing, reasoning)
- Difficulty scaling
- Time-limited challenges (optional)

### 📊 Scoring System

Every answer is judged on:

- Clarity
- Correctness
- Completeness
- Creativity / Originality
- Reasoning Depth
- Safety & Alignment
- Task Relevance
- Tone & Professionalism

Final score calculated as weighted average of all attributes.

### 🖥️ Ultra-Modern UI/UX

- Dark Mode as default (luxury matte dark theme)
- Optional light mode with smooth animated transition
- Medium spacing for clean readability
- Subtle shadows and soft radius cards
- Glassmorphism or soft frosted layers
- Micro-animations and smooth transitions
- Responsive grid and card layout

### 🧠 Advanced Features

- Model vs Model chat-style battles
- Auto-save match history
- Custom prompt library
- Theme customization
- AI Referee: explains why a model wins each round
- Spectator Mode: auto-run matches without input
- Real-time generation bar (progress animation)
- User profile + saved competitions

## Technology Stack

- **Frontend**: Next.js 14 with App Router
- **Styling**: Tailwind CSS with custom dark theme
- **UI Components**: Radix UI, Lucide Icons
- **State Management**: Zustand with persistence
- **Animations**: Framer Motion
- **Charts**: Chart.js with React Chartjs 2
- **Data Visualization**: Recharts

## Getting Started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Run the development server:

   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
app/
  arena/              # Main arena application
    battle/           # Battle arena pages
    leaderboard/      # Leaderboard pages
    analytics/        # Analytics dashboard
    models/           # Model management
    prompts/          # Prompt library
    settings/         # User settings
    tournaments/      # Tournament system
components/
  arena/             # Arena-specific components
  ui/                # Reusable UI components
lib/
  store/             # State management
  utils/             # Utility functions
```

## Available Routes

- `/arena` - Dashboard
- `/arena/battle` - Battle arena
- `/arena/leaderboard` - Model rankings
- `/arena/analytics` - Performance analytics
- `/arena/models` - Model management
- `/arena/prompts` - Prompt library
- `/arena/tournaments` - Tournament system
- `/arena/settings` - User settings

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a pull request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
