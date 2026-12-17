
from pydantic import BaseModel
from typing import List, Dict, Any


class AgentRequest(BaseModel):
    business: Dict[str, Any]
    seo_metrics: Dict[str, Any]
    previous_recommendations: List[Dict[str, Any]]
    previous_outcomes: List[Dict[str, Any]]
    recalled_memories: List[Dict[str, Any]]


class SEOFinding(BaseModel):
    description: str


class SEORecommendation(BaseModel):
    title: str
    reason: str
    action: str
    priority: str
    evidence: str


class AgentResponse(BaseModel):
    summary: str
    findings: List[SEOFinding]
    recommendations: List[SEORecommendation]
    sources: List[str]
    memory_used: bool
    reasoning: str
