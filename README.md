💻 Flight Search Frontend (HTML + JS)

This is the frontend UI for the Flight Search project.
It calls the FastAPI backend and displays flight results in a clean design.

🚀 Features

Simple and beautiful UI

Calls backend API using JavaScript fetch()

Displays airline, flight number, time, and price

Works on any hosting (Vercel, Netlify, GitHub Pages)

📁 Project Structure
flight-frontend/
│── index.html
│── script.js
│── style.css
│── README.md

🔧 Setup Instructions

Clone the repo

git clone https://github.com/YOUR_USERNAME/flight-frontend.git
cd flight-frontend


Open index.html in a browser
OR
Use VS Code Live Server.

🌐 Connecting to Backend

In script.js, update this line:

const response = await fetch(
    "https://YOUR_BACKEND_URL/search-flights?origin=" + origin + "&destination=" + destination
);


If running locally, use:

http://127.0.0.1:8000

🚀 Deploying Frontend

You can deploy this frontend on:

Platform	Type	Recommended
Vercel	Free	⭐ Best
Netlify	Free	⭐ Very Good
GitHub Pages	Free	Good

Simply upload the project and it will work.

🖼 Preview

The app shows:

Flight name

Flight number

Departure → Arrival

Price

Clean flight cards

🔗 Related Project

This frontend connects to the backend:
👉 fastapi-flight-scraper (GitHub link)

📢 Final Notes

🎉 You now have:

A professional backend repo

A clean frontend repo

Perfect GitHub READMEs

A deployable full-stack project

This looks GREAT on your portfolio and CV!
