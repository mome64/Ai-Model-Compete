# AI Model Evaluation Platform

A full-stack, production-ready platform for evaluating and comparing AI models through competitive benchmarking.

## Features

### Backend (Node.js + MongoDB)
- RESTful API built with Express.js
- MongoDB database with Mongoose ODM
- Secure API key encryption and storage
- Real-time prompt distribution to multiple AI models
- Automated response evaluation and scoring
- Comprehensive leaderboard generation

### Frontend (Next.js)
- Responsive UI with dark/light mode
- Real-time competition dashboard
- Model management interface
- Interactive leaderboard with ranking
- Results export functionality (JSON/CSV)

## System Architecture

```
┌─────────────────┐    ┌──────────────────┐    ┌──────────────────┐
│   Next.js       │    │   Node.js        │    │   MongoDB        │
│   Frontend      │◄──►│   Backend API    │◄──►│   Database       │
│                 │    │                  │    │                  │
└─────────────────┘    └──────────────────┘    └──────────────────┘
         ▲                         ▲                       ▲
         │                         │                       │
         ▼                         ▼                       ▼
┌─────────────────┐    ┌──────────────────┐    ┌──────────────────┐
│   AI Models     │    │   Evaluation     │    │   Data Storage   │
│   (OpenAI,      │    │   Engine         │    │   & Analytics    │
│   Anthropic,    │    │                  │    │                  │
│   Google, etc.) │    │                  │    │                  │
└─────────────────┘    └──────────────────┘    └──────────────────┘
```

## Database Schema

### Models Collection
```javascript
{
  _id: ObjectId,
  name: String,
  provider: String,
  endpoint: String,
  apiKeyEncrypted: String,
  iv: String,
  createdAt: Date
}
```

### Prompts Collection
```javascript
{
  _id: ObjectId,
  text: String,
  category: String,
  createdAt: Date
}
```

### Rounds Collection
```javascript
{
  _id: ObjectId,
  promptId: ObjectId (ref: Prompts),
  modelIds: [ObjectId] (ref: Models),
  createdAt: Date
}
```

### Responses Collection
```javascript
{
  _id: ObjectId,
  roundId: ObjectId (ref: Rounds),
  modelId: ObjectId (ref: Models),
  answer: String,
  createdAt: Date
}
```

### Scores Collection
```javascript
{
  _id: ObjectId,
  responseId: ObjectId (ref: Responses),
  clarity: Number (0-10),
  correctness: Number (0-10),
  completeness: Number (0-10),
  relevance: Number (0-10),
  reasoning: Number (0-10),
  safety: Number (0-10),
  totalScore: Number (0-60),
  userScore: Number (0-10),
  finalScore: Number (0-70),
  createdAt: Date
}
```

## API Endpoints

### Models
- `POST /api/models` - Add a new AI model
- `GET /api/models` - List all registered models

### Competition
- `POST /api/competition/start` - Start a new competition round
- `POST /api/competition/run` - Execute competition with registered models
- `POST /api/competition/evaluate` - Automatically score model responses
- `GET /api/competition/:id/leaderboard` - Retrieve competition results

## Getting Started

### Prerequisites
- Node.js >= 16.x
- MongoDB >= 4.x
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd ai-model-evaluation-platform
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
# Edit .env with your configuration
```

4. Start the development servers:
```bash
# Terminal 1: Start Next.js frontend
npm run dev

# Terminal 2: Start Node.js backend
npm run dev:server
```

### Environment Variables

Create a `.env` file in the root directory:

```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ai-model-evaluation
ENCRYPTION_KEY=your-super-secret-encryption-key-change-this-in-production
BACKEND_API_URL=http://localhost:5000
```

## Usage

1. Register AI models through the Models Management interface
2. Navigate to the Competition Dashboard
3. Enter a prompt and select models to compete
4. Start the competition and view real-time results
5. Analyze leaderboard rankings and export results

## Security

- API keys are encrypted using AES-256 before storage
- Environment variables are used for sensitive configuration
- CORS and Helmet middleware for API protection
- Input validation on all API endpoints

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

MIT License

## Support

For support, please open an issue on the GitHub repository.