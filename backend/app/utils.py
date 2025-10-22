from typing import List, Dict, Any
import re

def extract_seat_number(seat: str) -> int:
    """Extract the numeric part from seat label (e.g., 'A20' -> 20)"""
    match = re.search(r'\d+', seat)
    return int(match.group()) if match else 0

def process_boarding_sequence(df) -> List[Dict[str, Any]]:
    """Process the booking data and generate boarding sequence"""
    # Ensure required columns exist
    required_columns = {'Booking_ID', 'Seats'}
    if not required_columns.issubset(df.columns):
        raise ValueError("Input file must contain 'Booking_ID' and 'Seats' columns")
    
    # Process each booking
    bookings = []
    for _, row in df.iterrows():
        try:
            booking_id = int(row['Booking_ID'])
            seats = [s.strip() for s in str(row['Seats']).split(',') if s.strip()]
            
            if not seats:
                continue
                
            # Find the farthest seat in this booking
            max_distance = max(extract_seat_number(seat) for seat in seats)
            
            bookings.append({
                'booking_id': booking_id,
                'seats': seats,
                'max_distance': max_distance
            })
        except (ValueError, TypeError) as e:
            continue
    
    # Sort by max_distance (descending) and then by booking_id (ascending)
    sorted_bookings = sorted(
        bookings,
        key=lambda x: (-x['max_distance'], x['booking_id'])
    )
    
    # Prepare the response
    result = [
        {
            'seq': i + 1,
            'booking_id': booking['booking_id'],
            'seats': booking['seats'],
            'max_distance': booking['max_distance']
        }
        for i, booking in enumerate(sorted_bookings)
    ]
    
    return result
