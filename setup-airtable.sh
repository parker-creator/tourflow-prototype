#!/bin/bash
# Create Airtable tables for TourFlow
# Base: appQf2ZXi718WJdLi

BASE_ID="appQf2ZXi718WJdLi"
API_KEY="$AIRTABLE_API_KEY"

create_table() {
  local data="$1"
  local result=$(curl -s -X POST "https://api.airtable.com/v0/meta/bases/${BASE_ID}/tables" \
    -H "Authorization: Bearer ${API_KEY}" \
    -H "Content-Type: application/json" \
    -d "$data")
  echo "$result" | python3 -c "import sys,json; d=json.load(sys.stdin); print(d.get('id','ERROR'), d.get('name',''))" 2>/dev/null || echo "ERROR: $result"
}

echo "=== Creating Shows table ==="
SHOWS=$(create_table '{
  "name": "Shows",
  "fields": [
    {"name": "Show Name", "type": "singleLineText"},
    {"name": "Date", "type": "date", "options": {"dateFormat": {"name": "iso"}}},
    {"name": "City", "type": "singleLineText"},
    {"name": "State", "type": "singleLineText"},
    {"name": "Venue", "type": "singleLineText"},
    {"name": "Venue Address", "type": "singleLineText"},
    {"name": "Venue Capacity", "type": "number", "options": {"precision": 0}},
    {"name": "Status", "type": "singleSelect", "options": {"choices": [
      {"name": "Hold", "color": "yellowBright"},
      {"name": "Confirmed", "color": "greenBright"},
      {"name": "Cancelled", "color": "redBright"},
      {"name": "Completed", "color": "grayBright"},
      {"name": "Advance Sent", "color": "cyanBright"}
    ]}},
    {"name": "Load In", "type": "singleLineText"},
    {"name": "Sound Check", "type": "singleLineText"},
    {"name": "Doors", "type": "singleLineText"},
    {"name": "Show Time", "type": "singleLineText"},
    {"name": "Curfew", "type": "singleLineText"},
    {"name": "Guarantee", "type": "currency", "options": {"precision": 2, "symbol": "$"}},
    {"name": "Merch Cut", "type": "percent", "options": {"precision": 0}},
    {"name": "Promoter", "type": "singleLineText"},
    {"name": "Promoter Contact", "type": "singleLineText"},
    {"name": "Production Contact", "type": "singleLineText"},
    {"name": "Notes", "type": "multilineText"}
  ]
}')
echo "Shows: $SHOWS"
SHOWS_ID=$(echo $SHOWS | awk '{print $1}')

echo "=== Creating Personnel table ==="
PERSONNEL=$(create_table '{
  "name": "Personnel",
  "fields": [
    {"name": "Name", "type": "singleLineText"},
    {"name": "Role", "type": "singleSelect", "options": {"choices": [
      {"name": "Artist", "color": "purpleBright"},
      {"name": "Tour Manager", "color": "blueBright"},
      {"name": "Production Manager", "color": "cyanBright"},
      {"name": "FOH Engineer", "color": "greenBright"},
      {"name": "Monitor Engineer", "color": "greenBright"},
      {"name": "Guitar Tech", "color": "yellowBright"},
      {"name": "Drum Tech", "color": "yellowBright"},
      {"name": "Bass Tech", "color": "yellowBright"},
      {"name": "Backline Tech", "color": "yellowBright"},
      {"name": "Lighting Director", "color": "orangeBright"},
      {"name": "Video Director", "color": "orangeBright"},
      {"name": "Merch", "color": "pinkBright"},
      {"name": "Security", "color": "redBright"},
      {"name": "Driver", "color": "grayBright"},
      {"name": "Band", "color": "purpleBright"},
      {"name": "Other", "color": "grayBright"}
    ]}},
    {"name": "Email", "type": "email"},
    {"name": "Phone", "type": "phoneNumber"},
    {"name": "Emergency Contact", "type": "singleLineText"},
    {"name": "Emergency Phone", "type": "phoneNumber"},
    {"name": "Dietary", "type": "singleLineText"},
    {"name": "Shirt Size", "type": "singleSelect", "options": {"choices": [
      {"name": "XS"}, {"name": "S"}, {"name": "M"}, {"name": "L"}, {"name": "XL"}, {"name": "XXL"}
    ]}},
    {"name": "Per Diem Rate", "type": "currency", "options": {"precision": 2, "symbol": "$"}},
    {"name": "Active", "type": "checkbox", "options": {"icon": "check"}},
    {"name": "Notes", "type": "multilineText"}
  ]
}')
echo "Personnel: $PERSONNEL"
PERSONNEL_ID=$(echo $PERSONNEL | awk '{print $1}')

echo "=== Creating Flights table ==="
FLIGHTS=$(create_table '{
  "name": "Flights",
  "fields": [
    {"name": "Description", "type": "singleLineText"},
    {"name": "Passenger", "type": "singleLineText"},
    {"name": "Date", "type": "date", "options": {"dateFormat": {"name": "iso"}}},
    {"name": "Departure Airport", "type": "singleLineText"},
    {"name": "Arrival Airport", "type": "singleLineText"},
    {"name": "Departure Time", "type": "singleLineText"},
    {"name": "Arrival Time", "type": "singleLineText"},
    {"name": "Airline", "type": "singleLineText"},
    {"name": "Flight Number", "type": "singleLineText"},
    {"name": "Confirmation", "type": "singleLineText"},
    {"name": "Cost", "type": "currency", "options": {"precision": 2, "symbol": "$"}},
    {"name": "Status", "type": "singleSelect", "options": {"choices": [
      {"name": "Booked", "color": "greenBright"},
      {"name": "Pending", "color": "yellowBright"},
      {"name": "Cancelled", "color": "redBright"},
      {"name": "Completed", "color": "grayBright"}
    ]}},
    {"name": "Booked By", "type": "singleLineText"},
    {"name": "Notes", "type": "multilineText"}
  ]
}')
echo "Flights: $FLIGHTS"

echo "=== Creating Hotels table ==="
HOTELS=$(create_table '{
  "name": "Hotels",
  "fields": [
    {"name": "Hotel Name", "type": "singleLineText"},
    {"name": "City", "type": "singleLineText"},
    {"name": "Address", "type": "singleLineText"},
    {"name": "Check In", "type": "date", "options": {"dateFormat": {"name": "iso"}}},
    {"name": "Check Out", "type": "date", "options": {"dateFormat": {"name": "iso"}}},
    {"name": "Rooms", "type": "number", "options": {"precision": 0}},
    {"name": "Room Rate", "type": "currency", "options": {"precision": 2, "symbol": "$"}},
    {"name": "Total Cost", "type": "currency", "options": {"precision": 2, "symbol": "$"}},
    {"name": "Confirmation", "type": "singleLineText"},
    {"name": "Contact", "type": "singleLineText"},
    {"name": "Contact Phone", "type": "phoneNumber"},
    {"name": "Status", "type": "singleSelect", "options": {"choices": [
      {"name": "Booked", "color": "greenBright"},
      {"name": "Pending", "color": "yellowBright"},
      {"name": "Cancelled", "color": "redBright"}
    ]}},
    {"name": "Guests", "type": "multilineText"},
    {"name": "Notes", "type": "multilineText"}
  ]
}')
echo "Hotels: $HOTELS"

echo "=== Creating Ground Transport table ==="
TRANSPORT=$(create_table '{
  "name": "Ground Transport",
  "fields": [
    {"name": "Description", "type": "singleLineText"},
    {"name": "Type", "type": "singleSelect", "options": {"choices": [
      {"name": "Tour Bus", "color": "blueBright"},
      {"name": "Sprinter Van", "color": "cyanBright"},
      {"name": "Rental Car", "color": "greenBright"},
      {"name": "Airport Shuttle", "color": "yellowBright"},
      {"name": "Uber/Lyft", "color": "purpleBright"},
      {"name": "Other", "color": "grayBright"}
    ]}},
    {"name": "Date", "type": "date", "options": {"dateFormat": {"name": "iso"}}},
    {"name": "Pickup Location", "type": "singleLineText"},
    {"name": "Dropoff Location", "type": "singleLineText"},
    {"name": "Pickup Time", "type": "singleLineText"},
    {"name": "Company", "type": "singleLineText"},
    {"name": "Driver", "type": "singleLineText"},
    {"name": "Driver Phone", "type": "phoneNumber"},
    {"name": "Cost", "type": "currency", "options": {"precision": 2, "symbol": "$"}},
    {"name": "Confirmation", "type": "singleLineText"},
    {"name": "Passengers", "type": "multilineText"},
    {"name": "Notes", "type": "multilineText"}
  ]
}')
echo "Transport: $TRANSPORT"

echo "=== Creating Expenses table ==="
EXPENSES=$(create_table '{
  "name": "Expenses",
  "fields": [
    {"name": "Description", "type": "singleLineText"},
    {"name": "Category", "type": "singleSelect", "options": {"choices": [
      {"name": "Production", "color": "blueBright"},
      {"name": "Travel", "color": "cyanBright"},
      {"name": "Hotel", "color": "greenBright"},
      {"name": "Per Diem", "color": "yellowBright"},
      {"name": "Merch", "color": "pinkBright"},
      {"name": "Catering", "color": "orangeBright"},
      {"name": "Equipment", "color": "purpleBright"},
      {"name": "Misc", "color": "grayBright"}
    ]}},
    {"name": "Date", "type": "date", "options": {"dateFormat": {"name": "iso"}}},
    {"name": "Amount", "type": "currency", "options": {"precision": 2, "symbol": "$"}},
    {"name": "Paid By", "type": "singleLineText"},
    {"name": "Payment Method", "type": "singleSelect", "options": {"choices": [
      {"name": "Company Card", "color": "blueBright"},
      {"name": "Cash", "color": "greenBright"},
      {"name": "Personal (Reimbursable)", "color": "yellowBright"},
      {"name": "Invoice", "color": "grayBright"}
    ]}},
    {"name": "Show", "type": "singleLineText"},
    {"name": "Receipt", "type": "checkbox", "options": {"icon": "check"}},
    {"name": "Notes", "type": "multilineText"}
  ]
}')
echo "Expenses: $EXPENSES"

echo "=== Creating Day Sheets table ==="
DAYSHEETS=$(create_table '{
  "name": "Day Sheets",
  "fields": [
    {"name": "Title", "type": "singleLineText"},
    {"name": "Date", "type": "date", "options": {"dateFormat": {"name": "iso"}}},
    {"name": "Show", "type": "singleLineText"},
    {"name": "Type", "type": "singleSelect", "options": {"choices": [
      {"name": "Show Day", "color": "greenBright"},
      {"name": "Travel Day", "color": "blueBright"},
      {"name": "Day Off", "color": "yellowBright"},
      {"name": "Rehearsal", "color": "purpleBright"}
    ]}},
    {"name": "Schedule", "type": "multilineText"},
    {"name": "Travel Info", "type": "multilineText"},
    {"name": "Hotel Info", "type": "multilineText"},
    {"name": "Notes", "type": "multilineText"},
    {"name": "Weather", "type": "singleLineText"}
  ]
}')
echo "Day Sheets: $DAYSHEETS"

echo ""
echo "=== ALL TABLES CREATED ==="
echo "Update your app config with these table IDs"
