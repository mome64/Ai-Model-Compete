# System Architecture

## Component Diagram

```mermaid
graph TD
    A[Next.js Frontend] --> B[Node.js Backend API]
    B --> C[MongoDB Database]
    B --> D[AI Model APIs]
    
    D --> E[OpenAI API]
    D --> F[Anthropic API]
    D --> G[Google AI API]
    D --> H[Other AI Providers]
    
    subgraph "Frontend Layer"
        A
    end
    
    subgraph "Backend Layer"
        B
    end
    
    subgraph "Data Layer"
        C
    end
    
    subgraph "External Services"
        D
        E
        F
        G
        H
    end
```

## Data Flow

```mermaid
sequenceDiagram
    participant User
    participant Frontend
    participant Backend
    participant Database
    participant AIModels

    User->>Frontend: Registers AI models
    Frontend->>Backend: POST /api/models
    Backend->>Database: Store encrypted model credentials
    Database-->>Backend: Confirmation
    Backend-->>Frontend: Success response
    
    User->>Frontend: Starts competition
    Frontend->>Backend: POST /api/competition/start
    Backend->>Database: Create competition round
    Database-->>Backend: Round ID
    Backend-->>Frontend: Round details
    
    Frontend->>Backend: POST /api/competition/run
    Backend->>Database: Retrieve model credentials
    Database-->>Backend: Encrypted credentials
    Backend->>AIModels: Send prompt to all models
    AIModels-->>Backend: Model responses
    Backend->>Database: Store responses
    Database-->>Backend: Confirmation
    Backend-->>Frontend: Responses collected
    
    Frontend->>Backend: POST /api/competition/evaluate
    Backend->>Database: Retrieve responses
    Database-->>Backend: Response data
    Backend->>Backend: Calculate scores
    Backend->>Database: Store scores
    Database-->>Backend: Confirmation
    Backend-->>Frontend: Evaluation results
    
    User->>Frontend: Views leaderboard
    Frontend->>Backend: GET /api/competition/:id/leaderboard
    Backend->>Database: Retrieve scores and rankings
    Database-->>Backend: Leaderboard data
    Backend-->>Frontend: Leaderboard
    Frontend->>User: Display rankings
```

## Folder Structure

```
ai-model-evaluation-platform/
├── app/                    # Next.js frontend
│   ├── api/               # API routes (proxies to backend)
│   ├── arena/             # Main application pages
│   │   ├── competition/   # Competition dashboard
│   │   ├── models/        # Model management
│   │   ├── leaderboard/   # Results and rankings
│   │   └── ...            # Other pages
│   └── ...                # Other frontend files
├── components/            # Reusable UI components
├── hooks/                 # Custom React hooks
├── lib/                   # Utility functions and services
├── server/                # Node.js backend
│   ├── config/            # Configuration files
│   ├── controllers/       # Request handlers
│   ├── middleware/        # Express middleware
│   ├── models/            # Mongoose models
│   ├── routes/            # API route definitions
│   └── utils/             # Backend utilities
├── public/                # Static assets
└── ...                    # Configuration and documentation files
```