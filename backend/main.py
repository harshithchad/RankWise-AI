
import os
import json
import sqlite3

from pathlib import Path
from typing import Optional, Literal

from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field, HttpUrl
from hindsight_client import Hindsight


# =====================================
# CONFIGURATION
# =====================================

load_dotenv()

BASE_URL = os.getenv("HINDSIGHT_BASE_URL")
API_KEY = os.getenv("HINDSIGHT_API_KEY")
BANK_ID = os.getenv("HINDSIGHT_BANK_ID")

BASE_DIR = Path(__file__).resolve().parent
DB_PATH = BASE_DIR / "rankwise.db"

app = FastAPI(
    title="RankWise AI Backend",
    description="SEO backend with SQLite and Hindsight memory",
    version="1.4.0"
)


# =====================================
# DATABASE
# =====================================

def get_db_connection():
    connection = sqlite3.connect(DB_PATH)
    connection.row_factory = sqlite3.Row
    return connection


def initialize_database():
    connection = get_db_connection()

    try:
        connection.execute("""
            CREATE TABLE IF NOT EXISTS business_profiles (
                business_id TEXT PRIMARY KEY,
                business_name TEXT NOT NULL,
                website TEXT NOT NULL,
                industry TEXT NOT NULL,
                location TEXT NOT NULL,
                products_json TEXT NOT NULL,
                source_url TEXT NOT NULL,
                data_status TEXT NOT NULL
            )
        """)

        connection.execute("""
            CREATE TABLE IF NOT EXISTS seo_records (
                record_id INTEGER PRIMARY KEY AUTOINCREMENT,
                business_id TEXT NOT NULL,
                keyword TEXT NOT NULL,
                page_url TEXT NOT NULL,
                record_type TEXT NOT NULL,
                observation TEXT,
                data_source TEXT NOT NULL,
                data_status TEXT NOT NULL,
                clicks INTEGER,
                impressions INTEGER,
                ctr REAL,
                average_position REAL
            )
        """)

        connection.execute("""
            CREATE TABLE IF NOT EXISTS recommendations (
                recommendation_id INTEGER PRIMARY KEY AUTOINCREMENT,
                business_id TEXT NOT NULL,
                keyword TEXT NOT NULL,
                recommendation TEXT NOT NULL,
                reason TEXT,
                priority TEXT NOT NULL,
                source_urls_json TEXT NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        """)

        connection.execute("""
            CREATE TABLE IF NOT EXISTS outcomes (
                outcome_id INTEGER PRIMARY KEY AUTOINCREMENT,
                business_id TEXT NOT NULL,
                recommendation_id INTEGER NOT NULL,
                action_taken TEXT NOT NULL,
                outcome TEXT NOT NULL,
                outcome_status TEXT NOT NULL,
                observation_date TEXT,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        """)

        # Safe migration: add Hindsight tracking columns
        # to the existing outcomes table without deleting data.

        existing_columns = {
            row["name"]
            for row in connection.execute(
                "PRAGMA table_info(outcomes)"
            ).fetchall()
        }

        migrations = {
            "memory_status":
                "ALTER TABLE outcomes ADD COLUMN memory_status TEXT DEFAULT 'not_sent'",
            "memory_document_id":
                "ALTER TABLE outcomes ADD COLUMN memory_document_id TEXT",
            "memory_error":
                "ALTER TABLE outcomes ADD COLUMN memory_error TEXT"
        }

        for column, sql in migrations.items():
            if column not in existing_columns:
                connection.execute(sql)

        connection.commit()

    finally:
        connection.close()


# =====================================
# REQUEST MODELS
# =====================================

class MemoryStoreRequest(BaseModel):
    content: str = Field(min_length=5)


class MemoryRecallRequest(BaseModel):
    query: str = Field(min_length=3)


class MemoryReflectRequest(BaseModel):
    query: str = Field(min_length=3)
    context: Optional[str] = "RankWise SEO analysis"


class BusinessProfileRequest(BaseModel):
    business_id: str = "earthy-sapo"
    business_name: str
    website: HttpUrl
    industry: str
    location: str
    products: list[str]
    source_url: HttpUrl
    data_status: str = "website_observation"


class SEODataRequest(BaseModel):
    business_id: str = "earthy-sapo"
    keyword: str = Field(min_length=2)
    page_url: HttpUrl

    record_type: Literal[
        "website_observation",
        "keyword_idea",
        "search_console_metric",
        "simulated_metric"
    ]

    observation: Optional[str] = None
    data_source: str

    data_status: Literal[
        "verified",
        "keyword_hypothesis",
        "simulated"
    ]

    clicks: Optional[int] = Field(default=None, ge=0)
    impressions: Optional[int] = Field(default=None, ge=0)
    ctr: Optional[float] = Field(default=None, ge=0, le=100)
    average_position: Optional[float] = Field(default=None, gt=0)


class RecommendationRequest(BaseModel):
    business_id: str
    keyword: str
    recommendation: str = Field(min_length=5)
    reason: Optional[str] = None

    priority: Literal[
        "low", "medium", "high"
    ] = "medium"

    source_urls: list[str] = Field(default_factory=list)


class OutcomeRequest(BaseModel):
    business_id: str
    recommendation_id: int
    action_taken: str = Field(min_length=5)
    outcome: str = Field(min_length=5)

    outcome_status: Literal[
        "positive",
        "negative",
        "neutral",
        "not_measured"
    ] = "not_measured"

    observation_date: Optional[str] = None


# =====================================
# HINDSIGHT HELPERS
# =====================================

def get_hindsight_client():

    if not all([BASE_URL, API_KEY, BANK_ID]):
        raise HTTPException(
            status_code=500,
            detail="Hindsight configuration is missing. Check your .env file."
        )

    return Hindsight(
        base_url=BASE_URL,
        api_key=API_KEY
    )


def close_hindsight_client(client):
    if client is not None:
        try:
            client.close()
        except Exception:
            pass


def retain_outcome_memory(outcome_id: int):

    connection = get_db_connection()
    client = None

    try:
        row = connection.execute("""
            SELECT
                o.*,
                r.keyword,
                r.recommendation,
                r.reason,
                r.priority,
                r.source_urls_json,
                b.business_name,
                b.website,
                b.industry
            FROM outcomes o
            JOIN recommendations r
                ON o.recommendation_id = r.recommendation_id
            JOIN business_profiles b
                ON o.business_id = b.business_id
            WHERE o.outcome_id = ?
        """, (outcome_id,)).fetchone()

        if row is None:
            raise HTTPException(
                status_code=404,
                detail="Outcome not found."
            )

        document_id = f"rankwise-outcome-{outcome_id}"

        # Keep the memory factual and structured.
        memory_content = {
            "record_type": "completed_seo_experience",
            "outcome_id": row["outcome_id"],
            "business_id": row["business_id"],
            "business_name": row["business_name"],
            "website": row["website"],
            "industry": row["industry"],
            "keyword": row["keyword"],
            "recommendation": row["recommendation"],
            "recommendation_reason": row["reason"],
            "recommendation_priority": row["priority"],
            "action_taken": row["action_taken"],
            "observed_outcome": row["outcome"],
            "outcome_status": row["outcome_status"],
            "observation_date": row["observation_date"],
            "source_urls": json.loads(row["source_urls_json"]),
            "data_note": (
                "This is an unmeasured outcome."
                if row["outcome_status"] == "not_measured"
                else "Outcome status was recorded by the user."
            )
        }

        client = get_hindsight_client()

        result = client.retain(
            bank_id=BANK_ID,
            content=json.dumps(memory_content),
            context="RankWise SEO recommendation, action and outcome history",
            document_id=document_id
        )

        connection.execute("""
            UPDATE outcomes
            SET memory_status = 'retained',
                memory_document_id = ?,
                memory_error = NULL
            WHERE outcome_id = ?
        """, (document_id, outcome_id))

        connection.commit()

        return {
            "success": True,
            "memory_status": "retained",
            "document_id": document_id,
            "hindsight_response": str(result)
        }

    except Exception as error:

        connection.execute("""
            UPDATE outcomes
            SET memory_status = 'failed',
                memory_error = ?
            WHERE outcome_id = ?
        """, (str(error), outcome_id))

        connection.commit()

        raise HTTPException(
            status_code=500,
            detail=f"Could not retain outcome in Hindsight: {str(error)}"
        )

    finally:
        connection.close()
        close_hindsight_client(client)


def memory_to_dict(memory):

    if isinstance(memory, dict):
        return memory

    return {
        "id": str(getattr(memory, "id", "")),
        "type": str(getattr(memory, "type", "")),
        "text": str(getattr(memory, "text", memory))
    }


# =====================================
# HEALTH CHECK
# =====================================

@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "message": "RankWise AI Backend is running!"
    }


# =====================================
# MEMORY: MANUAL STORE
# =====================================

@app.post("/memory/store")
def store_memory(request: MemoryStoreRequest):

    client = get_hindsight_client()

    try:
        result = client.retain(
            bank_id=BANK_ID,
            content=request.content,
            context="RankWise SEO memory"
        )

        return {
            "success": True,
            "message": "SEO memory stored successfully!",
            "data": str(result)
        }

    except Exception as error:
        raise HTTPException(
            status_code=500,
            detail=f"Memory storage failed: {str(error)}"
        )

    finally:
        close_hindsight_client(client)


# =====================================
# MEMORY: RECALL
# =====================================

@app.post("/memory/recall")
def recall_memory(request: MemoryRecallRequest):

    client = get_hindsight_client()

    try:
        result = client.recall(
            bank_id=BANK_ID,
            query=request.query
        )

        memories = [
            memory_to_dict(memory)
            for memory in result.results
        ]

        return {
            "success": True,
            "message": "Memory retrieval completed!",
            "memories": memories
        }

    except Exception as error:
        raise HTTPException(
            status_code=500,
            detail=f"Memory retrieval failed: {str(error)}"
        )

    finally:
        close_hindsight_client(client)


# =====================================
# MEMORY: REFLECT
# =====================================

@app.post("/memory/reflect")
def reflect_memory(request: MemoryReflectRequest):

    client = get_hindsight_client()

    try:
        result = client.reflect(
            bank_id=BANK_ID,
            query=request.query,
            context=request.context
        )

        return {
            "success": True,
            "reflection": getattr(result, "text", str(result)),
            "based_on": [
                str(item)
                for item in (getattr(result, "based_on", None) or [])
            ]
        }

    except Exception as error:
        raise HTTPException(
            status_code=500,
            detail=f"Memory reflection failed: {str(error)}"
        )

    finally:
        close_hindsight_client(client)


# =====================================
# MEMORY: LIST
# =====================================


@app.get("/memory/list")
def list_memories(
    search_query: Optional[str] = None,
    limit: int = 20,
    offset: int = 0
):
    if limit < 1 or limit > 100 or offset < 0:
        raise HTTPException(
            status_code=400,
            detail="Limit must be 1-100 and offset cannot be negative."
        )

    client = get_hindsight_client()

    try:
        result = client.list_memories(
            bank_id=BANK_ID,
            search_query=search_query,
            limit=limit,
            offset=offset
        )

        # Convert the SDK response into a dictionary
        if hasattr(result, "model_dump"):
            result_data = result.model_dump()
        elif hasattr(result, "dict"):
            result_data = result.dict()
        elif isinstance(result, dict):
            result_data = result
        else:
            result_data = vars(result)

        # Extract the memory collection
        raw_items = result_data.get(
            "results",
            result_data.get("items", [])
        )

        # Handle SDK response formats safely
        if isinstance(raw_items, dict):
            raw_items = raw_items.get("items", [])

        memories = []

        for memory in raw_items:
            if hasattr(memory, "model_dump"):
                memory_data = memory.model_dump()
            elif hasattr(memory, "dict"):
                memory_data = memory.dict()
            elif isinstance(memory, dict):
                memory_data = memory
            else:
                memory_data = vars(memory)

            memories.append({
                "id": memory_data.get("id"),
                "type": memory_data.get(
                    "type",
                    memory_data.get("fact_type")
                ),
                "text": memory_data.get("text", ""),
                "context": memory_data.get("context"),
                "document_id": memory_data.get("document_id"),
                "state": memory_data.get("state")
            })

        return {
            "success": True,
            "total": result_data.get("total", len(memories)),
            "limit": limit,
            "offset": offset,
            "memories": memories
        }

    except Exception as error:
        raise HTTPException(
            status_code=500,
            detail=f"Could not list memories: {str(error)}"
        )

    finally:
        close_hindsight_client(client)

# =====================================
# MEMORY: RETAIN EXISTING OUTCOME
# =====================================

@app.post("/memory/retain-outcome/{outcome_id}")
def retain_existing_outcome(outcome_id: int):

    return retain_outcome_memory(outcome_id)


# =====================================
# BUSINESS: CREATE / UPDATE
# =====================================

@app.post("/business")
def save_business_profile(request: BusinessProfileRequest):

    connection = get_db_connection()

    try:
        connection.execute("""
            INSERT OR REPLACE INTO business_profiles (
                business_id, business_name, website, industry,
                location, products_json, source_url, data_status
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        """, (
            request.business_id,
            request.business_name,
            str(request.website),
            request.industry,
            request.location,
            json.dumps(request.products),
            str(request.source_url),
            request.data_status
        ))

        connection.commit()

        return {
            "success": True,
            "message": "Business profile saved successfully!",
            "business": {
                "business_id": request.business_id,
                "business_name": request.business_name,
                "website": str(request.website),
                "industry": request.industry,
                "location": request.location,
                "products": request.products,
                "source_url": str(request.source_url),
                "data_status": request.data_status
            }
        }

    except sqlite3.Error as error:
        raise HTTPException(
            status_code=500,
            detail=f"Database error: {str(error)}"
        )

    finally:
        connection.close()


# =====================================
# BUSINESS: GET PROFILE
# =====================================

@app.get("/business/{business_id}")
def get_business_profile(business_id: str):

    connection = get_db_connection()

    try:
        row = connection.execute("""
            SELECT * FROM business_profiles
            WHERE business_id = ?
        """, (business_id,)).fetchone()

        if row is None:
            raise HTTPException(
                status_code=404,
                detail="Business profile not found."
            )

        return {
            "success": True,
            "business": {
                "business_id": row["business_id"],
                "business_name": row["business_name"],
                "website": row["website"],
                "industry": row["industry"],
                "location": row["location"],
                "products": json.loads(row["products_json"]),
                "source_url": row["source_url"],
                "data_status": row["data_status"]
            }
        }

    finally:
        connection.close()


# =====================================
# SEO DATA: SAVE
# =====================================

@app.post("/seo-data")
def save_seo_data(request: SEODataRequest):

    connection = get_db_connection()

    try:
        business = connection.execute("""
            SELECT business_id FROM business_profiles
            WHERE business_id = ?
        """, (request.business_id,)).fetchone()

        if business is None:
            raise HTTPException(
                status_code=404,
                detail="Business profile not found."
            )

        cursor = connection.execute("""
            INSERT INTO seo_records (
                business_id, keyword, page_url, record_type,
                observation, data_source, data_status,
                clicks, impressions, ctr, average_position
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        """, (
            request.business_id,
            request.keyword,
            str(request.page_url),
            request.record_type,
            request.observation,
            request.data_source,
            request.data_status,
            request.clicks,
            request.impressions,
            request.ctr,
            request.average_position
        ))

        connection.commit()

        return {
            "success": True,
            "message": "SEO data saved successfully!",
            "record_id": cursor.lastrowid
        }

    except sqlite3.Error as error:
        raise HTTPException(
            status_code=500,
            detail=f"Database error: {str(error)}"
        )

    finally:
        connection.close()


# =====================================
# SEO DATA: GET
# =====================================

@app.get("/seo-data/{business_id}")
def get_seo_data(business_id: str):

    connection = get_db_connection()

    try:
        rows = connection.execute("""
            SELECT * FROM seo_records
            WHERE business_id = ?
            ORDER BY record_id DESC
        """, (business_id,)).fetchall()

        return {
            "success": True,
            "count": len(rows),
            "records": [dict(row) for row in rows]
        }

    finally:
        connection.close()


# =====================================
# RECOMMENDATIONS: SAVE
# =====================================

@app.post("/recommendations")
def save_recommendation(request: RecommendationRequest):

    connection = get_db_connection()

    try:
        business = connection.execute("""
            SELECT business_id FROM business_profiles
            WHERE business_id = ?
        """, (request.business_id,)).fetchone()

        if business is None:
            raise HTTPException(
                status_code=404,
                detail="Business profile not found."
            )

        cursor = connection.execute("""
            INSERT INTO recommendations (
                business_id, keyword, recommendation, reason,
                priority, source_urls_json
            )
            VALUES (?, ?, ?, ?, ?, ?)
        """, (
            request.business_id,
            request.keyword,
            request.recommendation,
            request.reason,
            request.priority,
            json.dumps(request.source_urls)
        ))

        connection.commit()

        return {
            "success": True,
            "message": "Recommendation saved successfully!",
            "recommendation_id": cursor.lastrowid
        }

    except sqlite3.Error as error:
        raise HTTPException(
            status_code=500,
            detail=f"Database error: {str(error)}"
        )

    finally:
        connection.close()


# =====================================
# RECOMMENDATIONS: GET
# =====================================

@app.get("/recommendations/{business_id}")
def get_recommendations(business_id: str):

    connection = get_db_connection()

    try:
        rows = connection.execute("""
            SELECT * FROM recommendations
            WHERE business_id = ?
            ORDER BY recommendation_id DESC
        """, (business_id,)).fetchall()

        recommendations = []

        for row in rows:
            recommendations.append({
                "recommendation_id": row["recommendation_id"],
                "business_id": row["business_id"],
                "keyword": row["keyword"],
                "recommendation": row["recommendation"],
                "reason": row["reason"],
                "priority": row["priority"],
                "source_urls": json.loads(row["source_urls_json"]),
                "created_at": row["created_at"]
            })

        return {
            "success": True,
            "count": len(recommendations),
            "recommendations": recommendations
        }

    finally:
        connection.close()


# =====================================
# OUTCOMES: SAVE + AUTOMATIC HINDSIGHT
# =====================================

@app.post("/outcomes")
def save_outcome(request: OutcomeRequest):

    connection = get_db_connection()

    try:
        recommendation = connection.execute("""
            SELECT recommendation_id
            FROM recommendations
            WHERE recommendation_id = ?
            AND business_id = ?
        """, (
            request.recommendation_id,
            request.business_id
        )).fetchone()

        if recommendation is None:
            raise HTTPException(
                status_code=404,
                detail="Recommendation not found for this business."
            )

        cursor = connection.execute("""
            INSERT INTO outcomes (
                business_id, recommendation_id,
                action_taken, outcome, outcome_status,
                observation_date
            )
            VALUES (?, ?, ?, ?, ?, ?)
        """, (
            request.business_id,
            request.recommendation_id,
            request.action_taken,
            request.outcome,
            request.outcome_status,
            request.observation_date
        ))

        outcome_id = cursor.lastrowid
        connection.commit()

    except sqlite3.Error as error:
        raise HTTPException(
            status_code=500,
            detail=f"Database error: {str(error)}"
        )

    finally:
        connection.close()

    # Save to SQLite first. Then attempt Hindsight.
    # A Hindsight failure must not lose the saved outcome.

    try:
        memory_result = retain_outcome_memory(outcome_id)

        return {
            "success": True,
            "message": "Outcome saved and retained in Hindsight!",
            "outcome_id": outcome_id,
            "memory_status": memory_result["memory_status"],
            "memory_document_id": memory_result["document_id"]
        }

    except Exception as error:
        return {
            "success": True,
            "message": "Outcome saved in SQLite, but Hindsight storage failed.",
            "outcome_id": outcome_id,
            "memory_status": "failed",
            "memory_error": str(error),
            "retry_endpoint": f"/memory/retain-outcome/{outcome_id}"
        }

# =====================================
# OUTCOMES: GET
# =====================================

@app.get("/outcomes/{business_id}")
def get_outcomes(business_id: str):

    connection = get_db_connection()

    try:
        rows = connection.execute("""
            SELECT * FROM outcomes
            WHERE business_id = ?
            ORDER BY outcome_id DESC
        """, (business_id,)).fetchall()

        return {
            "success": True,
            "count": len(rows),
            "outcomes": [dict(row) for row in rows]
        }

    finally:
        connection.close()


# =====================================
# STARTUP
# =====================================

@app.on_event("startup")
def startup_event():
    initialize_database()
# =====================================
# AI ANALYSIS: SQLITE + HINDSIGHT + AGENT
# =====================================

import httpx

@app.post("/agent/analyze/{business_id}")
def analyze_business(business_id: str):
    agent_url = os.getenv("AGENT_URL")

    if not agent_url:
        raise HTTPException(
            status_code=500,
            detail="AGENT_URL is missing from .env."
        )

    business = get_business_profile(business_id)["business"]
    seo_records = get_seo_data(business_id)["records"]
    recommendations = get_recommendations(business_id)["recommendations"]
    outcomes = get_outcomes(business_id)["outcomes"]

    client = get_hindsight_client()

    try:
        result = client.recall(
            bank_id=BANK_ID,
            query=(
                f"Business ID: {business_id}. "
                f"Business: {business['business_name']}. "
                "Find previous SEO recommendations, actions and outcomes."
            )
        )

        memories = [
            memory_to_dict(item)
            for item in result.results
        ]

    except Exception as e:
        raise HTTPException(
            status_code=502,
            detail=f"Hindsight recall failed: {str(e)}"
        )

    finally:
        close_hindsight_client(client)

    payload = {
        "business": business,
        "seo_metrics": {
            "records": seo_records
        },
        "previous_recommendations": recommendations,
        "previous_outcomes": outcomes,
        "recalled_memories": memories
    }

    try:
        response = httpx.post(
            agent_url,
            json=payload,
            timeout=120.0
        )

        response.raise_for_status()
        analysis = response.json()

    except httpx.HTTPStatusError as e:
        raise HTTPException(
            status_code=502,
            detail=f"Agent returned HTTP {e.response.status_code}: {e.response.text}"
        )

    except httpx.TimeoutException:
        raise HTTPException(
            status_code=504,
            detail="The AI agent timed out."
        )

    except httpx.RequestError as e:
        raise HTTPException(
            status_code=502,
            detail=f"Could not connect to AI agent: {str(e)}"
        )

    except ValueError as e:
        raise HTTPException(
            status_code=502,
            detail=f"Agent returned invalid JSON: {str(e)}"
        )

    required = {
        "summary",
        "findings",
        "recommendations",
        "sources",
        "memory_used",
        "reasoning"
    }

    if not isinstance(analysis, dict) or not required.issubset(analysis):
        raise HTTPException(
            status_code=502,
            detail="Agent response is missing required fields."
        )

    return {
        "success": True,
        "business_id": business_id,
        "memories_sent": len(memories),
        "analysis": analysis
    }
