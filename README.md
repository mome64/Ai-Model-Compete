# AI Model Evaluation Arena

A next-generation, highly interactive platform where multiple AI models compete head-to-head in professional, automated, or user-driven judging rounds. Built with Next.js, React, and Tailwind CSS.

## 🎮 Core Features

### Competition Modes

- **Automated Judging Mode**: Scoring powered by an internal evaluator model
- **User Judging Mode**: Users evaluate outputs manually with interactive controls
- **Hybrid Judging Mode**: Combines AI scoring + bonus user votes

### Model Match Types

- **1v1 Head-to-Head**: Direct competition between two models
- **Multi-model Round**: Competitions with 3-10+ models
- **Tournament Bracket**: Quarter, semi, and final rounds
- **League System**: Points and standings tracking
- **Challenge Mode**: One model vs all others

### Prompt Selection

- User-selected prompts
- Random generator by category
- Real-world tasks (coding, writing, reasoning)
- Difficulty scaling
- Time-limited challenges (optional)

### Scoring System

Every answer is judged on:

- Clarity
- Correctness
- Completeness
- Creativity / Originality
- Reasoning Depth
- Safety & Alignment
- Task Relevance
- Tone & Professionalism

**Final Score Formula**: Weighted average of all scoring attributes (weights adjustable by user)

## 🖥️ UI/UX Design

### General Aesthetic

- Dark Mode as default (luxury matte dark theme)
- Optional light mode with smooth animated transition
- Medium spacing (balanced, readable, clean)
- No heavy borders, instead uses:
  - Subtle shadows
  - Soft radius cards
  - Depth layers
  - Floating elements

### Typography

- 16–17px base font
- 22–32px section titles
- 40–50px hero title

### Layout Characteristics

- Glassmorphism or soft frosted layers
- Smooth hover effects
- Animated card expansion
- Modal panels with blurred backgrounds
- Clean navbar with minimal icons
- Model responses revealed with slide/fade animations
- Responsive grid and card layout
- Scroll-based transitions (parallax, fade-in, slide)

### Color System

- Primary: Subtle neon blues, purples, cyans
- Accents: Thin glowing edges or soft gradients
- Shadows: Medium soft blur for depth
- No over-bright or oversaturated elements

### Interactive Elements

- Sliders for scoring
- Drag-to-rank UI for ordering models
- Collapsible response cards
- Toggle to hide model names until judging
- Button micro-interactions (press depth, glow, ripple)
- Smooth screen transitions (fade, slide, dissolve)
- Real-time "AI typing effect" for generated answers

## 📊 Leaderboard & Analytics

### After Each Round

- Per-model score breakdown
- Animated bars for attribute scores
- Radar chart for strengths
- Trendline showing performance across rounds
- "Round Winner" announcement animation

### Final Results

- Global ranking
- Overall accuracy score
- Win percentage
- Category-specific best model
- "Most Consistent Model" award
- Exportable results (JSON/CSV/PDF)

## 📱 Responsiveness

- Desktop optimized
- Tablet-friendly
- Mobile-friendly
- Adaptive grid for model cards
- Fluid transitions across breakpoints

## 🧠 Advanced Extra Features

- Model vs Model chat-style battles
- Auto-save match history
- Custom prompt library
- Theme customization
- AI Referee: Explains why a model wins each round
- Spectator Mode: Auto-run matches without input
- Real-time generation bar (progress animation)
- User profile + saved competitions

## 🎯 Deliverables

At the end of every competition, the system produces:

- ✅ Final Ranked List
- ✅ All rounds + scores summary
- ✅ Charts & analytics
- ✅ Winning model highlight
- ✅ Exportable results
- ✅ Replay option & shareable link

## 🚀 Getting Started

### Prerequisites

- Node.js 16+
- npm, yarn, or pnpm

### Installation

```bash
# Clone the repository
git clone <repository-url>

# Navigate to the project directory
cd ai-model-arena

# Install dependencies
npm install

# Run the development server
npm run dev
```

### Available Scripts

- `npm run dev`: Runs the app in development mode
- `npm run build`: Builds the app for production
- `npm run start`: Runs the built app in production mode
- `npm run lint`: Runs the linter

## 🛠️ Tech Stack

- **Frontend**: Next.js 14, React 18, Tailwind CSS
- **UI Components**: Radix UI, Lucide React Icons
- **State Management**: React Context API
- **Animations**: Framer Motion
- **Styling**: Tailwind CSS with custom themes
- **Deployment**: Vercel

## 📁 Project Structure

```
app/
  arena/
    battle/
      page.js          # Battle arena page
    leaderboard/
      page.js          # Leaderboard page
    analytics/
      page.js          # Analytics dashboard
    prompts/
      page.js          # Prompt library
    history/
      page.js          # Match history
    tournaments/
      page.js          # Tournament brackets
    settings/
      page.js          # User settings
    page.js            # Main arena dashboard
components/
  arena/
    battle-arena.js    # Battle arena component
    leaderboard.js     # Leaderboard display
    model-card.js      # Model information cards
    model-response.js  # Model response display
    navigation.js      # Sidebar navigation
    prompt-library.js  # Prompt selection
    scoring-panel.js   # Evaluation scoring
    settings-panel.js  # User settings
    tournament-bracket.js # Tournament brackets
    user-profile.js    # User profile
  ui/                  # Reusable UI components
lib/
  utils.js            # Utility functions
public/                # Static assets
styles/                # Global styles
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Inspired by cutting-edge AI evaluation platforms
- Built with modern web technologies
- Designed for the future of AI model comparison
