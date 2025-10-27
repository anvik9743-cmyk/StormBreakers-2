document.addEventListener('DOMContentLoaded', function() {
    // Initialize the map
    const map = L.map('map').setView([40.7128, -74.0060], 13); // Default coordinates
    
    // Add OpenStreetMap tiles - COMPLETELY FREE, no API key needed
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 19
    }).addTo(map);
    
    // Add a marker
    L.marker([40.7128, -74.0060])
        .addTo(map)
        .bindPopup('Hello, this is your campus!')
        .openPopup();
});