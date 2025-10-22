# Backend - Bus Boarding Sequence Generator

## Stack
- FastAPI
- Pandas / openpyxl
- Uvicorn

## Endpoints
- `POST /api/upload` - form-data file upload (CSV or XLSX). Returns ordered sequence.
- `POST /api/process` - JSON body with an array of objects `{ booking_id: number, seats: string[] }`.

## File format
CSV / Excel must contain columns:
- `Booking_ID` (int)
- `Seats` (string like `A1,B1`)

## Run locally
```bash
# Create venv (Windows PowerShell)
python -m venv .venv
. .venv/Scripts/Activate.ps1

pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

## Logic
- Extract numeric part of each seat label (e.g., `A20` -> `20`).
- Compute `max_distance` for each booking.
- Sort by `max_distance` desc, tie-breaker by `booking_id` asc.
