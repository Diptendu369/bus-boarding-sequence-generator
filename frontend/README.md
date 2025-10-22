# Frontend - Bus Boarding Sequence Generator

## Stack
- React + Bootstrap
- Axios

## Run locally
```bash
# From frontend directory
npm install
npm start
```

The app expects the backend at `http://localhost:8000`. Use the upload form to send CSV/XLSX.

## CSV format
```
Booking_ID,Seats
101,A1,B1
120,A20,C2
```
Or as a single comma-separated field for seats: `101,"A1,B1"`.
