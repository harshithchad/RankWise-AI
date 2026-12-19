# RankWise AI

### An Evidence-Based SEO Agent with Persistent Business Memory

RankWise AI is an AI-powered SEO and marketing assistant that helps businesses understand website content, maintain SEO context, and make informed optimization decisions.

Unlike a conventional chatbot, RankWise AI uses **Hindsight persistent memory** to remember previous conversations, recommendations, decisions, and recorded outcomes. This allows the agent to build on previous interactions rather than treating every question as a new conversation.

## Key Features

- **AI-Powered SEO Assistance:** Answers business-specific SEO questions using available business and website evidence.
- **Persistent Memory:** Uses Hindsight to retain and recall relevant information across conversations.
- **Conversation Continuity:** Uses previous discussions to avoid unnecessary repetition and maintain context.
- **Evidence-Based Recommendations:** Separates website observations, keyword hypotheses, verified metrics, simulated metrics, and recorded outcomes.
- **Website Analysis:** Crawls accessible website pages and records keyword occurrences.
- **Recommendation Tracking:** Maintains recommendations and their recorded outcomes.
- **Transparent Responses:** Provides supporting evidence, sources, memory status, and reasoning.

## The Core Memory Workflow

RankWise AI follows four stages:

1. **Retrieve:** Retrieve relevant memories and previous business conversations from Hindsight.
2. **Reason:** Combine retrieved context with current business information and available SEO evidence.
3. **Respond:** Generate an evidence-based answer through the AI agent.
4. **Retain:** Store the new conversation so relevant information can be recalled later.

This creates continuity across repeated interactions.

## System Architecture

The system consists of three main components:

### 1. Frontend
Provides the user interface for:
- Overview Dashboard
- Website Workspace
- SEO Intelligence
- AI Agent Interface
- Memory-related information

### 2. Main Backend
Built with Python and FastAPI.

Responsibilities:
- Business profile management
- Website crawling and SEO observations
- Recommendation and outcome tracking
- Conversation storage
- Hindsight memory retrieval and retention
- Communication with the AI agent

Database: SQLite

### 3. AI Agent Service
Built with Python and FastAPI.

Responsibilities:
- Processes business-related questions
- Uses retrieved business context and memory
- Generates structured AI responses
- Provides evidence, sources, and reasoning

The AI agent uses Groq for language-model inference.

### 4. Persistent Memory
Hindsight provides long-term memory capabilities.

It allows RankWise AI to retrieve relevant information from earlier interactions and retain new conversations for future use.

## Technology Stack

| Component | Technology |
|---|---|
| Backend API | Python, FastAPI |
| AI Agent | Groq |
| Persistent Memory | Hindsight |
| Database | SQLite |
| Frontend | React |
| API Testing | Swagger UI |
| Communication | REST APIs |

## Demonstration Business

**Earthy Sapo** is used as the example business for demonstrating RankWise AI.

Website: https://earthysapo.com/

The project uses website observations and keyword ideas to demonstrate SEO analysis and persistent business memory.

Example keyword topics:
- Ayurvedic personal care
- Reetha shampoo bar
- Herbal soaps
- Shampoo bars
- Natural skincare

Important: Website keyword occurrences are content observations. They do not represent Google rankings, search volume, impressions, or traffic.

## Evidence and Memory Principles

RankWise AI follows strict evidence rules:

1. Website observations are different from verified SEO metrics.
2. Keyword hypotheses do not prove search demand or ranking.
3. Simulated data must never be presented as real business results.
4. Missing documentation does not prove that something is absent.
5. An SEO change is considered completed only when a supporting recorded outcome confirms it.
6. Recommendations and completed actions must remain separate.
7. Previous conversations should inform future answers without inventing facts.

## Running the Backend

### Main Backend

Navigate to the main backend directory:

```powershell
cd SEO-Agent-Backend
```

Activate the virtual environment:

```powershell
.\.venv\Scripts\Activate.ps1
```

Install dependencies if needed:

```powershell
pip install -r requirements.txt
```

Create a `.env` file with the required configuration:

```env
AGENT_URL=http://127.0.0.1:8001/agent/analyze
HINDSIGHT_BASE_URL=your_hindsight_base_url
HINDSIGHT_API_KEY=your_hindsight_api_key
HINDSIGHT_BANK_ID=seo-agent
```

Use the actual reachable AI agent URL for your setup. Never commit API keys or secrets.

Start the server:

```powershell
python -m uvicorn main:app --reload --port 8002
```

Main backend Swagger documentation:

http://127.0.0.1:8002/docs

### AI Agent Service

Navigate to the AI agent directory:

```powershell
cd ai-agent
```

Activate its virtual environment and configure the required Groq API key in its `.env` file.

Start the service:

```powershell
python -m uvicorn main:app --reload --host 0.0.0.0 --port 8001
```

AI agent Swagger documentation:

http://127.0.0.1:8001/docs

For a multi-device setup, configure the main backend to use the AI agent computer's reachable local network address instead of `127.0.0.1`.

## Example AI Agent Request

Endpoint:

```http
POST /agent/ask/earthy-sapo
```

Request:

```json
{
  "question": "What homepage SEO recommendation did we previously discuss?"
}
```

The response includes:
- AI-generated answer
- Supporting evidence
- Sources
- Memory usage status
- Retrieved memory count
- Recent conversation count
- Reasoning
- Hindsight retention status

## Project Objective

The objective of RankWise AI is to develop a context-aware SEO assistant that remembers business history, learns from previous interactions, and provides consistent, transparent, evidence-based recommendations.

**RankWise AI — Remembering business context. Reasoning with evidence. Improving decisions.**

WEBSITE LINK:
https://rankwiseai.vercel.app/
