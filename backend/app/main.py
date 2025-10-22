from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from typing import List, Dict, Any
import pandas as pd
from pydantic import BaseModel
from .utils import process_boarding_sequence

app = FastAPI(title="Bus Boarding Sequence Generator")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class BoardingSequenceRequest(BaseModel):
    booking_id: int
    seats: List[str]

class BoardingSequenceResponse(BaseModel):
    sequence: List[Dict[str, Any]]

@app.post("/api/upload", response_model=BoardingSequenceResponse)
async def upload_file(file: UploadFile = File(...)):
    if not file.filename.endswith(('.csv', '.xlsx')):
        raise HTTPException(status_code=400, detail="File must be a CSV or Excel file")
    
    try:
        # Always reset pointer before reading
        file.file.seek(0)
        if file.filename.endswith('.csv'):
            df = pd.read_csv(file.file)
        else:
            df = pd.read_excel(file.file, engine='openpyxl')
        
        # Process the data
        result = process_boarding_sequence(df)
        return {"sequence": result}
        
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@app.post("/api/process", response_model=BoardingSequenceResponse)
async def process_data(data: List[BoardingSequenceRequest]):
    try:
        # Convert to DataFrame for processing
        df = pd.DataFrame([{"Booking_ID": item.booking_id, "Seats": ",".join(item.seats)} for item in data])
        result = process_boarding_sequence(df)
        return {"sequence": result}
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@app.get("/health")
async def health():
    return {"status": "ok"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
