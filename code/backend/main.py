from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import random
from datetime import datetime

app = FastAPI(title="CarbonTrace API", version="1.0.0")

from fastapi.responses import JSONResponse
@app.middleware("http")
async def review_only_guard(request, call_next):
    if request.method not in {"GET", "HEAD", "OPTIONS"}:
        return JSONResponse({"detail": "Research prototype: interactive actions are disabled; no real-world processing."}, status_code=503)
    return await call_next(request)


app.add_middleware(
    CORSMiddleware,
    allow_origins=[f"http://{host}:{port}" for host in ("localhost", "127.0.0.1") for port in range(3000, 3020)],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

class CarbonFootprint(BaseModel):
    transport: float
    energy: float
    food: float
    shopping: float
    total: float
    month: str
    year: int

class CarbonOffset(BaseModel):
    id: int
    name: str
    tons: float
    price: float
    project_type: str
    location: str
    nft_token_id: Optional[str] = None

class NFTCertificate(BaseModel):
    token_id: str
    offset_id: int
    owner: str
    minted_at: str
    verified: bool

@app.get("/")
async def root():
    return {"message": "CarbonTrace API - Carbon Footprint Tracker", "version": "1.0.0"}

@app.get("/health")
async def health():
    return {"status": "healthy"}

@app.get("/api/footprint", response_model=CarbonFootprint)
async def get_footprint():
    return CarbonFootprint(
        transport=2.5,
        energy=1.8,
        food=1.2,
        shopping=0.8,
        total=6.3,
        month=datetime.now().strftime("%B"),
        year=datetime.now().year
    )

@app.get("/api/footprint/history", response_model=List[CarbonFootprint])
async def get_footprint_history():
    history = []
    months = ["January", "February", "March", "April", "May", "June"]
    
    for i, month in enumerate(months):
        history.append(CarbonFootprint(
            transport=random.uniform(2, 3),
            energy=random.uniform(1.5, 2.5),
            food=random.uniform(1, 1.5),
            shopping=random.uniform(0.5, 1),
            total=random.uniform(5, 8),
            month=month,
            year=2024
        ))
    
    return history

@app.get("/api/offsets", response_model=List[CarbonOffset])
async def get_offsets():
    offsets = [
        {
            "id": 1,
            "name": "Forest Preservation",
            "tons": 5,
            "price": 25,
            "project_type": "Reforestation",
            "location": "Amazon Rainforest",
            "nft_token_id": "0x1234...5678"
        },
        {
            "id": 2,
            "name": "Renewable Energy",
            "tons": 10,
            "price": 45,
            "project_type": "Solar Farm",
            "location": "Nevada, USA",
            "nft_token_id": "0xabcd...efgh"
        },
        {
            "id": 3,
            "name": "Ocean Cleanup",
            "tons": 3,
            "price": 15,
            "project_type": "Marine Conservation",
            "location": "Pacific Ocean",
            "nft_token_id": None
        },
    ]
    return offsets

@app.post("/api/offsets/purchase")
async def purchase_offset(offset_id: int, user_id: str):
    return {
        "message": "Offset purchased successfully",
        "offset_id": offset_id,
        "user_id": user_id,
        "nft_minted": True,
        "token_id": f"0x{random.randint(1000, 9999)}...{random.randint(1000, 9999)}",
        "purchased_at": datetime.now().isoformat()
    }

@app.get("/api/nft-certificates", response_model=List[NFTCertificate])
async def get_nft_certificates(user_id: str):
    return [
        {
            "token_id": "0x1234...5678",
            "offset_id": 1,
            "owner": user_id,
            "minted_at": "2024-01-15T10:00:00",
            "verified": True
        },
        {
            "token_id": "0xabcd...efgh",
            "offset_id": 2,
            "owner": user_id,
            "minted_at": "2024-02-20T14:30:00",
            "verified": True
        }
    ]

@app.get("/api/impact")
async def get_impact_summary():
    return {
        "total_offset": 18,
        "trees_equivalent": 9,
        "miles_not_driven": 3600,
        "co2_reduction_percentage": 75,
        "projects_supported": 3
    }

@app.post("/api/footprint/log")
async def log_footprint(category: str, amount: float, unit: str):
    return {
        "message": "Footprint logged successfully",
        "category": category,
        "amount": amount,
        "unit": unit,
        "logged_at": datetime.now().isoformat()
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="127.0.0.1", port=8000)
