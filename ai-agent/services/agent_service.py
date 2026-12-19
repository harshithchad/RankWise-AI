
import json
import re

from services.groq_service import ask_groq
from schemas import AgentResponse


def generate_agent_response(request):

    output_format = {
        "summary": "Brief SEO summary",
        "findings": [
            {
                "description": "Finding supported by supplied data"
            }
        ],
        "recommendations": [
            {
                "title": "Recommendation title",
                "reason": "Why it is needed",
                "action": "What should be done",
                "priority": "High, Medium or Low",
                "evidence": "Supporting evidence"
            }
        ],
        "sources": [],
        "memory_used": False,
        "reasoning": "Explain how previous outcomes and relevant memories influenced the analysis."
    }

    prompt = f"""
You are an evidence-based SEO marketing AI agent.

BUSINESS:
{json.dumps(request.business)}

SEO METRICS:
{json.dumps(request.seo_metrics)}

PREVIOUS RECOMMENDATIONS:
{json.dumps(request.previous_recommendations)}

PREVIOUS OUTCOMES:
{json.dumps(request.previous_outcomes)}

RECALLED MEMORIES:
{json.dumps(request.recalled_memories)}

RULES:
1. Use only the supplied information.
2. Never invent rankings, traffic, search volume or results.
3. Compare previous recommendations with their actual outcomes.
4. Do not blindly repeat unsuccessful recommendations.
5. Explain how previous outcomes influence new recommendations.
6. Use recalled memories only when relevant.
7. Set memory_used to true only when relevant recalled information
   materially influences your analysis.
8. Set memory_used to false when no relevant memory is used.
9. Never claim success without evidence.
10. Clearly mention missing information.
11. Return valid JSON only, without Markdown.
12. Findings must be objects containing a description field.
13. Recommendations must contain all five required fields.

Return JSON matching this exact structure:
{json.dumps(output_format, indent=4)}
"""

    response = ask_groq(prompt)

    response = response.strip()
    response = re.sub(r"^```(?:json)?\s*", "", response)
    response = re.sub(r"\s*```$", "", response)

    result = json.loads(response)

    validated_result = AgentResponse(**result)

    return validated_result
