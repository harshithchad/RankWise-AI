
from fastapi import FastAPI, HTTPException
from schemas import AgentRequest, AgentResponse
from services.agent_service import generate_agent_response

app = FastAPI(
    title="Earthy Sapo SEO AI Agent",
    description="Groq-powered SEO analysis agent",
    version="1.0"
)


@app.get("/")
def home():
    return {
        "message": "Earthy Sapo SEO AI Agent is running!"
    }


@app.post("/agent/analyze", response_model=AgentResponse)
def analyze_agent(request: AgentRequest):

    try:
        return generate_agent_response(request)

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=str(e)
        )
