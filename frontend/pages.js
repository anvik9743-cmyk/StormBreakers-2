// Pages Initialization
(function() {
    document.addEventListener('DOMContentLoaded', function() {
        // Initialize pages
        console.log('📄 Pages initialized');
        
        // Map page special handling
        const mapPage = document.getElementById('map-page');
        const mapContainer = mapPage ? mapPage.querySelector('#map') : null;
        
        // Only initialize map when map page is shown
        if (mapContainer) {
            window.initializeMapWhenNeeded = function() {
                if (mapContainer.innerHTML === '' && !window.mapInitialized) {
                    // Map will be initialized by script.js
                    window.mapInitialized = true;
                }
            };
        }
    });
})();