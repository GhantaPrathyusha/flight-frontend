async function searchFlights() {
    const origin = document.getElementById("origin").value;
    const destination = document.getElementById("destination").value;

    document.getElementById("status").innerText = "Searching flights... ⏳";
    document.getElementById("results").innerHTML = "";

    const response = await fetch(
        `https://flight-backend-yj5w.onrender.com?origin=${origin}&destination=${destination}`
    );

    const data = await response.json();

    document.getElementById("status").innerText =
        `Found ${data.total_flights} flights`;

    data.flights.forEach(f => {
        const card = `
            <div class="flight-card">
                <strong>${f.airline}</strong><br>
                Flight: ${f.flight_number}<br>
                ⏰ ${f.departure} → ${f.arrival}<br>
                💰 Price: ${f.price}<br>
            </div>
        `;
        document.getElementById("results").innerHTML += card;
    });
}
