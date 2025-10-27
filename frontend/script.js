document.addEventListener('DOMContentLoaded', function() {
    // Government Engineering College, Hassan - REAL COORDINATES
    // Address: Dairy Circle, Katihalli, Hassan, Karnataka 573201, India
    // GPS: 13°00′38″N 76°07′14″E
    const COLLEGE_LAT = 13.00944;
    const COLLEGE_LNG = 76.12056;
    
    // Campus buildings database with real college location references
    const campusBuildings = [
        { id: 'main', name: 'Main Building (Admin)', lat: 13.00944, lng: 76.12056, category: 'admin', description: 'Administrative Building - Main Entry' },
        { id: 'cse', name: 'CSE Department', lat: 13.00935, lng: 76.12070, category: 'academic', description: 'Computer Science & Engineering' },
        { id: 'ece', name: 'ECE Department', lat: 13.00955, lng: 76.12045, category: 'academic', description: 'Electronics & Communication' },
        { id: 'mech', name: 'Mechanical Engineering', lat: 13.00920, lng: 76.12030, category: 'academic', description: 'Mechanical Engineering Department' },
        { id: 'civil', name: 'Civil Engineering', lat: 13.00955, lng: 76.12075, category: 'academic', description: 'Civil Engineering Department' },
        { id: 'library', name: 'Central Library', lat: 13.00960, lng: 76.12000, category: 'academic', description: 'Main Library & Resource Center' },
        { id: 'cafeteria', name: 'Main Cafeteria', lat: 13.00900, lng: 76.12080, category: 'dining', description: 'Dining & Food Court' },
        { id: 'hostel1', name: 'Boys Hostel Block A', lat: 13.00880, lng: 76.12040, category: 'residence', description: 'Residential Block A' },
        { id: 'hostel2', name: 'Boys Hostel Block B', lat: 13.00875, lng: 76.12100, category: 'residence', description: 'Residential Block B' },
        { id: 'gym', name: 'Sports Complex', lat: 13.00850, lng: 76.12070, category: 'recreation', description: 'Gymnasium & Sports Facilities' },
        { id: 'lab', name: 'Computing Lab', lat: 13.00940, lng: 76.12090, category: 'academic', description: 'Central Computing Laboratory' },
        { id: 'clinic', name: 'Medical Center', lat: 13.00920, lng: 76.12000, category: 'admin', description: 'Campus Medical Center' }
    ];

    // Initialize the map with Leaflet - centered on real college location
    const map = L.map('map').setView([COLLEGE_LAT, COLLEGE_LNG], 18);
    
    // Define multiple tile layers with high-resolution support
    const streetLayer = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 19,
        className: 'street-layer'
    });

    // High-resolution satellite layer (Esri World Imagery) - MOST RELIABLE
    const satelliteLayer = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
        attribution: '&copy; Esri, DigitalGlobe, Earthstar Geographics, CNES/Airbus DS',
        maxZoom: 20,
        className: 'satellite-layer',
        crossOrigin: 'anonymous'
    });

    // Alternative satellite layer - USGS High Resolution Imagery
    const usgsLayer = L.tileLayer('https://basemap.nationalmap.gov/arcgis/rest/services/USGSImageryOnly/MapServer/tile/{z}/{y}/{x}', {
        attribution: '&copy; USGS',
        maxZoom: 16,
        className: 'usgs-layer',
        crossOrigin: 'anonymous'
    });

    // Add satellite as default layer
    satelliteLayer.addTo(map);

    // Layer control to switch between map types
    const baseLayers = {
        '🛰️ Satellite (Esri)': satelliteLayer,
        '🛰️ Satellite (USGS)': usgsLayer,
        '🗺️ Street Map': streetLayer
    };

    const layerControl = L.control.layers(baseLayers, null, { position: 'topright' });
    layerControl.addTo(map);

    // Add zoom controls with better positioning
    L.control.zoom({ position: 'bottomright' }).addTo(map);

    // Track zoom level for dynamic satellite enhancement
    map.on('zoomend', function() {
        const zoomLevel = map.getZoom();
        
        // Enhance satellite visibility at higher zoom levels
        // Apply to both Esri and USGS satellite imagery
        if (zoomLevel >= 18) {
            map.getContainer().style.filter = 'brightness(1.08) contrast(1.15)';
        } else if (zoomLevel >= 16) {
            map.getContainer().style.filter = 'brightness(1.03) contrast(1.08)';
        } else if (zoomLevel >= 14) {
            map.getContainer().style.filter = 'brightness(1.01) contrast(1.03)';
        } else {
            map.getContainer().style.filter = 'brightness(1) contrast(1)';
        }
    });

    // Store for markers and routing
    const markers = {};
    let routingControl = null;
    let fromMarker = null;
    let toMarker = null;

    // Function to get marker color based on category
    function getMarkerColor(category) {
        const colors = {
            'academic': 'blue',
            'dining': 'orange',
            'residence': 'red',
            'recreation': 'green',
            'admin': 'purple'
        };
        return colors[category] || 'blue';
    }

    // Add College Center Marker (pulsing indicator)
    const collegeCenterIcon = L.divIcon({
        html: `<div style="
            width: 16px;
            height: 16px;
            background: linear-gradient(135deg, #6a64ff, #8a84ff);
            border: 3px solid white;
            border-radius: 50%;
            box-shadow: 0 0 0 2px #6a64ff, 0 0 10px rgba(106, 100, 255, 0.6);
            animation: pulse-glow 2s infinite;
        "></div>`,
        iconSize: [25, 25],
        iconAnchor: [12, 12],
        className: 'campus-center-marker'
    });

    const collegeCenter = L.marker([COLLEGE_LAT, COLLEGE_LNG], { icon: collegeCenterIcon })
        .addTo(map)
        .bindPopup(`
            <div style="font-family: Arial; width: 250px; text-align: center;">
                <strong style="font-size: 18px; color: #6a64ff;">
                    <i class="fas fa-graduation-cap" style="margin-right: 8px;"></i>
                    Government Engineering College, Hassan
                </strong><br>
                <small style="color: #666;">Dairy Circle, Katihalli</small><br>
                <small style="color: #999;">Hassan - 573201, Karnataka</small><br>
                <hr style="border: 1px solid rgba(106, 100, 255, 0.2); margin: 8px 0;">
                <small style="color: #6a64ff;"><strong>GPS:</strong> 13°00′38″N 76°07′14″E</small><br>
                <small style="color: #6a64ff;"><strong>Phone:</strong> +91 81722 40150</small>
            </div>
        `, {
            maxWidth: 300,
            className: 'college-popup'
        });

    // Add markers for all buildings
    campusBuildings.forEach(building => {
        const color = getMarkerColor(building.category);
        const iconUrl = `https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-${color}.png`;
        
        const customIcon = L.icon({
            iconUrl: iconUrl,
            shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
            iconSize: [25, 41],
            iconAnchor: [12, 41],
            popupAnchor: [1, -34],
            shadowSize: [41, 41]
        });

        const marker = L.marker([building.lat, building.lng], { icon: customIcon })
            .addTo(map)
            .bindPopup(`
                <div style="font-family: Arial; width: 200px;">
                    <strong style="font-size: 16px; color: #6a64ff;">${building.name}</strong><br>
                    <small style="color: #666;">${building.description}</small><br>
                    <small style="color: #999;">Category: ${building.category}</small>
                </div>
            `);

        markers[building.id] = marker;
    });

    // Populate select dropdowns
    const fromSelect = document.getElementById('from-select');
    const toSelect = document.getElementById('to-select');
    
    campusBuildings.forEach(building => {
        const option1 = document.createElement('option');
        option1.value = building.id;
        option1.textContent = building.name;
        fromSelect.appendChild(option1);

        const option2 = document.createElement('option');
        option2.value = building.id;
        option2.textContent = building.name;
        toSelect.appendChild(option2);
    });

    // Function to calculate distance between two points (in meters)
    function calculateDistance(lat1, lng1, lat2, lng2) {
        const R = 6371000; // Earth's radius in meters
        const dLat = (lat2 - lat1) * Math.PI / 180;
        const dLng = (lng2 - lng1) * Math.PI / 180;
        const a = 
            Math.sin(dLat/2) * Math.sin(dLat/2) +
            Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
            Math.sin(dLng/2) * Math.sin(dLng/2);
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
        return R * c;
    }

    // Function to draw direct route line between two points
    function drawDirectRoute(fromBuilding, toBuilding) {
        // Remove previous routing if exists
        if (routingControl) {
            map.removeControl(routingControl);
            routingControl = null;
        }

        // Remove previous markers if exists
        if (fromMarker) map.removeLayer(fromMarker);
        if (toMarker) map.removeLayer(toMarker);

        // Create route line
        const latlngs = [
            [fromBuilding.lat, fromBuilding.lng],
            [toBuilding.lat, toBuilding.lng]
        ];

        // Draw polyline (route)
        const polyline = L.polyline(latlngs, {
            color: '#6a64ff',
            weight: 4,
            opacity: 0.8,
            dashArray: '5, 5'
        }).addTo(map);

        // Add start and end markers
        const startIcon = L.icon({
            iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-green.png',
            shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
            iconSize: [25, 41],
            iconAnchor: [12, 41],
            popupAnchor: [1, -34],
            shadowSize: [41, 41]
        });

        const endIcon = L.icon({
            iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png',
            shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
            iconSize: [25, 41],
            iconAnchor: [12, 41],
            popupAnchor: [1, -34],
            shadowSize: [41, 41]
        });

        fromMarker = L.marker([fromBuilding.lat, fromBuilding.lng], { icon: startIcon })
            .addTo(map)
            .bindPopup(`<strong style="color: green;">START</strong><br>${fromBuilding.name}`)
            .openPopup();

        toMarker = L.marker([toBuilding.lat, toBuilding.lng], { icon: endIcon })
            .addTo(map)
            .bindPopup(`<strong style="color: red;">END</strong><br>${toBuilding.name}`);

        // Fit map to show entire route
        const group = L.featureGroup([fromMarker, toMarker, polyline]);
        map.fitBounds(group.getBounds(), { padding: [50, 50] });

        // Calculate distance and walking time
        const distance = calculateDistance(fromBuilding.lat, fromBuilding.lng, toBuilding.lat, toBuilding.lng);
        const walkingTime = Math.ceil(distance / 1.4); // Average walking speed: 1.4 m/s
        const minutes = Math.ceil(walkingTime / 60);

        // Update info section with detailed directions
        const infoSection = document.getElementById('info-section');
        if (infoSection) {
            infoSection.innerHTML = `
                <h3><i class="fas fa-info-circle"></i> Route Details</h3>
                <div style="background: rgba(106, 100, 255, 0.05); padding: 12px; border-radius: 8px; margin-bottom: 10px;">
                    <p style="margin: 5px 0;"><strong>From:</strong> ${fromBuilding.name}</p>
                    <p style="margin: 5px 0;"><strong>To:</strong> ${toBuilding.name}</p>
                </div>
                <div style="background: rgba(106, 100, 255, 0.08); padding: 12px; border-radius: 8px; border-left: 4px solid #6a64ff;">
                    <p style="margin: 5px 0;"><strong style="color: #6a64ff;">Distance:</strong> ${distance.toFixed(0)} meters (${(distance/1000).toFixed(2)} km)</p>
                    <p style="margin: 5px 0;"><strong style="color: #6a64ff;">Walking Time:</strong> ~${minutes} minutes</p>
                    <p style="margin: 5px 0; font-size: 12px; color: #666;">Route shown in blue dashed line</p>
                </div>
            `;
        }
    }

    // Get Directions button handler
    document.getElementById('get-directions').addEventListener('click', function() {
        const fromId = fromSelect.value;
        const toId = toSelect.value;

        if (!fromId || !toId) {
            alert('Please select both starting point and destination');
            return;
        }

        if (fromId === toId) {
            alert('Starting point and destination must be different');
            return;
        }

        const fromBuilding = campusBuildings.find(b => b.id === fromId);
        const toBuilding = campusBuildings.find(b => b.id === toId);

        if (!fromBuilding || !toBuilding) {
            alert('Invalid selection');
            return;
        }

        drawDirectRoute(fromBuilding, toBuilding);
    });

    // Clear Directions button handler
    document.getElementById('clear-directions').addEventListener('click', function() {
        // Remove routing
        if (routingControl) {
            map.removeControl(routingControl);
            routingControl = null;
        }

        // Remove direction markers
        if (fromMarker) {
            map.removeLayer(fromMarker);
            fromMarker = null;
        }
        if (toMarker) {
            map.removeLayer(toMarker);
            toMarker = null;
        }

        // Remove all polylines
        map.eachLayer(layer => {
            if (layer instanceof L.Polyline && !(layer instanceof L.Polygon)) {
                map.removeLayer(layer);
            }
        });

        // Reset form
        fromSelect.value = '';
        toSelect.value = '';

        // Reset info section
        const infoSection = document.getElementById('info-section');
        if (infoSection) {
            infoSection.innerHTML = `
                <h3><i class="fas fa-info-circle"></i> Information</h3>
                <p class="info-text">Click on a marker to view building details</p>
            `;
        }

        // Reset map view
        map.setView([COLLEGE_LAT, COLLEGE_LNG], 16);
    });

    // Quick Access filter buttons
    const featureButtons = document.querySelectorAll('.feature-btn');
    featureButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filter = this.dataset.filter;
            
            // Update active state
            featureButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');

            // Filter markers
            if (filter === 'all') {
                campusBuildings.forEach(building => {
                    if (markers[building.id]) markers[building.id].addTo(map);
                });
            } else {
                campusBuildings.forEach(building => {
                    if (building.category === filter) {
                        if (markers[building.id]) markers[building.id].addTo(map);
                    } else {
                        if (markers[building.id]) map.removeLayer(markers[building.id]);
                    }
                });
            }
        });
    });

    // Search functionality in sidebar
    const searchInput = document.getElementById('search-input');
    searchInput.addEventListener('keyup', function() {
        const searchTerm = this.value.toLowerCase().trim();
        
        if (!searchTerm) {
            // Show all markers
            campusBuildings.forEach(building => {
                if (markers[building.id]) markers[building.id].addTo(map);
            });
            return;
        }

        let found = false;
        campusBuildings.forEach(building => {
            const matches = building.name.toLowerCase().includes(searchTerm) || 
                           building.description.toLowerCase().includes(searchTerm);
            
            if (matches) {
                if (markers[building.id]) {
                    markers[building.id].addTo(map);
                    found = true;
                    // Pan to first matching building
                    if (!found || building.id === searchTerm) {
                        map.panTo([building.lat, building.lng]);
                        markers[building.id].openPopup();
                    }
                }
            } else {
                if (markers[building.id]) map.removeLayer(markers[building.id]);
            }
        });

        if (!found) {
            alert('No buildings found matching: ' + this.value);
        }
    });

    // Set default 'All Buildings' as active
    const allBtn = document.querySelector('[data-filter="all"]');
    if (allBtn) allBtn.classList.add('active');

    // ================================
    // 🔵 CAMPUSGO-STYLE FEATURES
    // ================================
    
    // Blue Dot Location Tracking
    let userLocationMarker = null;
    let locationAccuracy = null;
    let isTrackingLocation = false;
    
    // Add "My Location" button
    const myLocationBtn = document.createElement('button');
    myLocationBtn.id = 'my-location-btn';
    myLocationBtn.innerHTML = '<i class="fas fa-location-dot"></i>';
    myLocationBtn.title = 'Show My Location (Blue Dot Navigation)';
    myLocationBtn.style.cssText = `
        position: absolute;
        bottom: 90px;
        right: 10px;
        width: 45px;
        height: 45px;
        background: linear-gradient(135deg, #6a64ff, #8a84ff);
        border: none;
        border-radius: 50%;
        color: white;
        font-size: 20px;
        cursor: pointer;
        box-shadow: 0 4px 12px rgba(106, 100, 255, 0.4);
        transition: all 0.3s ease;
        z-index: 999;
        display: flex;
        align-items: center;
        justify-content: center;
    `;
    
    myLocationBtn.addEventListener('mouseover', () => {
        myLocationBtn.style.transform = 'scale(1.1)';
        myLocationBtn.style.boxShadow = '0 6px 18px rgba(106, 100, 255, 0.6)';
    });
    
    myLocationBtn.addEventListener('mouseout', () => {
        myLocationBtn.style.transform = 'scale(1)';
        myLocationBtn.style.boxShadow = '0 4px 12px rgba(106, 100, 255, 0.4)';
    });
    
    document.querySelector('.map-container').appendChild(myLocationBtn);
    
    // Function to create Blue Dot marker (CampusGo style)
    function createBlueDotMarker(lat, lng) {
        const blueDotIcon = L.divIcon({
            html: `
                <div style="
                    width: 20px;
                    height: 20px;
                    background: linear-gradient(135deg, #4285F4, #1E88E5);
                    border: 4px solid white;
                    border-radius: 50%;
                    box-shadow: 0 0 0 2px #4285F4, 0 0 15px rgba(66, 133, 244, 0.6);
                    animation: pulse-blue-dot 2s infinite;
                "></div>
            `,
            iconSize: [28, 28],
            iconAnchor: [14, 14],
            className: 'blue-dot-marker'
        });
        
        return L.marker([lat, lng], { icon: blueDotIcon });
    }
    
    // Get user's location (Blue Dot)
    myLocationBtn.addEventListener('click', function() {
        if (!isTrackingLocation) {
            myLocationBtn.style.background = 'linear-gradient(135deg, #FF6B6B, #EE5A6F)';
            myLocationBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
            
            if (navigator.geolocation) {
                navigator.geolocation.getCurrentPosition(
                    function(position) {
                        const lat = position.coords.latitude;
                        const lng = position.coords.longitude;
                        const accuracy = position.coords.accuracy;
                        
                        // Remove old marker if exists
                        if (userLocationMarker) map.removeLayer(userLocationMarker);
                        if (locationAccuracy) map.removeLayer(locationAccuracy);
                        
                        // Add Blue Dot marker
                        userLocationMarker = createBlueDotMarker(lat, lng).addTo(map);
                        
                        // Add accuracy circle
                        locationAccuracy = L.circle([lat, lng], {
                            radius: accuracy,
                            color: '#4285F4',
                            weight: 2,
                            opacity: 0.3,
                            fillColor: '#4285F4',
                            fillOpacity: 0.1,
                            dashArray: '5, 5'
                        }).addTo(map);
                        
                        // Pan to location
                        map.panTo([lat, lng]);
                        map.setZoom(18);
                        
                        isTrackingLocation = true;
                        myLocationBtn.style.background = 'linear-gradient(135deg, #4285F4, #1E88E5)';
                        myLocationBtn.innerHTML = '<i class="fas fa-check"></i>';
                        
                        // Show location banner (CampusGo style)
                        const locationBanner = document.getElementById('location-banner');
                        if (locationBanner) {
                            locationBanner.style.display = 'block';
                        }
                        
                        // Show location details in sidebar
                        const infoSection = document.getElementById('info-section');
                        if (infoSection) {
                            infoSection.innerHTML = `
                                <h3><i class="fas fa-location-dot" style="color: #4285F4;"></i> Your Location</h3>
                                <div style="background: rgba(66, 133, 244, 0.05); padding: 12px; border-radius: 8px; border-left: 4px solid #4285F4;">
                                    <p style="margin: 5px 0;"><strong>Latitude:</strong> ${lat.toFixed(5)}°</p>
                                    <p style="margin: 5px 0;"><strong>Longitude:</strong> ${lng.toFixed(5)}°</p>
                                    <p style="margin: 5px 0;"><strong>Accuracy:</strong> ±${accuracy.toFixed(1)}m</p>
                                </div>
                            `;
                        }
                        
                        // Auto-reset after 10 seconds
                        setTimeout(() => {
                            isTrackingLocation = false;
                            myLocationBtn.innerHTML = '<i class="fas fa-location-dot"></i>';
                            if (locationBanner) {
                                locationBanner.style.display = 'none';
                            }
                        }, 10000);
                    },
                    function(error) {
                        myLocationBtn.style.background = 'linear-gradient(135deg, #6a64ff, #8a84ff)';
                        myLocationBtn.innerHTML = '<i class="fas fa-location-dot"></i>';
                        alert('Unable to get your location. Simulating position at campus center.');
                        
                        // Simulate location at college center for demo
                        const lat = COLLEGE_LAT + (Math.random() - 0.5) * 0.001;
                        const lng = COLLEGE_LNG + (Math.random() - 0.5) * 0.001;
                        
                        if (userLocationMarker) map.removeLayer(userLocationMarker);
                        if (locationAccuracy) map.removeLayer(locationAccuracy);
                        
                        userLocationMarker = createBlueDotMarker(lat, lng).addTo(map);
                        
                        locationAccuracy = L.circle([lat, lng], {
                            radius: 50,
                            color: '#4285F4',
                            weight: 2,
                            opacity: 0.3,
                            fillColor: '#4285F4',
                            fillOpacity: 0.1,
                            dashArray: '5, 5'
                        }).addTo(map);
                        
                        map.panTo([lat, lng]);
                        map.setZoom(18);
                    }
                );
            } else {
                alert('Geolocation is not supported by your browser. Using simulated location.');
                // Simulate for demo
                const lat = COLLEGE_LAT;
                const lng = COLLEGE_LNG;
                
                if (userLocationMarker) map.removeLayer(userLocationMarker);
                userLocationMarker = createBlueDotMarker(lat, lng).addTo(map);
                map.panTo([lat, lng]);
                map.setZoom(18);
            }
        }
    });
    
    // Enhanced Directions with Turn-by-Turn steps
    function generateDirectionSteps(fromBuilding, toBuilding, distance) {
        const steps = [];
        const bearing = Math.atan2(
            toBuilding.lng - fromBuilding.lng,
            toBuilding.lat - fromBuilding.lat
        ) * 180 / Math.PI;
        
        const direction = bearing < 0 ? bearing + 360 : bearing;
        let directionName = 'Head';
        
        if (direction >= 337.5 || direction < 22.5) directionName = 'Head North';
        else if (direction >= 22.5 && direction < 67.5) directionName = 'Head Northeast';
        else if (direction >= 67.5 && direction < 112.5) directionName = 'Head East';
        else if (direction >= 112.5 && direction < 157.5) directionName = 'Head Southeast';
        else if (direction >= 157.5 && direction < 202.5) directionName = 'Head South';
        else if (direction >= 202.5 && direction < 247.5) directionName = 'Head Southwest';
        else if (direction >= 247.5 && direction < 292.5) directionName = 'Head West';
        else if (direction >= 292.5 && direction < 337.5) directionName = 'Head Northwest';
        
        steps.push({
            instruction: `${directionName} towards ${toBuilding.name}`,
            distance: distance,
            duration: Math.ceil(distance / 1.4)
        });
        
        steps.push({
            instruction: `Walk for approximately ${Math.ceil(distance / 1000 * 100) / 100} km`,
            distance: distance,
            duration: Math.ceil(distance / 1.4)
        });
        
        steps.push({
            instruction: `You have arrived at ${toBuilding.name}`,
            distance: 0,
            duration: 0
        });
        
        return steps;
    }
    
    // Display directions with step-by-step guidance
    const originalDrawDirectRoute = drawDirectRoute;
    window.drawDirectRouteWithSteps = function(fromBuilding, toBuilding) {
        originalDrawDirectRoute(fromBuilding, toBuilding);
        
        const distance = calculateDistance(fromBuilding.lat, fromBuilding.lng, toBuilding.lat, toBuilding.lng);
        const steps = generateDirectionSteps(fromBuilding, toBuilding, distance);
        
        const infoSection = document.getElementById('info-section');
        if (infoSection) {
            let stepsHTML = `
                <h3><i class="fas fa-directions"></i> Turn-by-Turn Directions</h3>
                <div style="background: linear-gradient(135deg, rgba(106, 100, 255, 0.08), rgba(106, 100, 255, 0.04)); padding: 12px; border-radius: 8px; border-left: 4px solid #6a64ff; max-height: 200px; overflow-y: auto;">
            `;
            
            steps.forEach((step, index) => {
                stepsHTML += `
                    <div style="padding: 8px 0; border-bottom: 1px solid rgba(106, 100, 255, 0.1); display: flex; align-items: center;">
                        <span style="background: #6a64ff; color: white; width: 24px; height: 24px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: bold; margin-right: 10px;">${index + 1}</span>
                        <div style="flex: 1;">
                            <p style="margin: 0; font-size: 13px; font-weight: 500; color: #333;">${step.instruction}</p>
                            ${step.distance > 0 ? `<p style="margin: 3px 0; font-size: 11px; color: #999;">${step.distance.toFixed(0)}m • ${Math.ceil(step.duration / 60)}min</p>` : ''}
                        </div>
                    </div>
                `;
            });
            
            stepsHTML += `</div>`;
            infoSection.innerHTML = stepsHTML;
        }
    };
    
    // Override get directions button to use steps
    document.getElementById('get-directions').addEventListener('click', function() {
        const fromId = fromSelect.value;
        const toId = toSelect.value;

        if (!fromId || !toId) {
            alert('Please select both starting point and destination');
            return;
        }

        if (fromId === toId) {
            alert('Starting point and destination must be different');
            return;
        }

        const fromBuilding = campusBuildings.find(b => b.id === fromId);
        const toBuilding = campusBuildings.find(b => b.id === toId);

        if (!fromBuilding || !toBuilding) {
            alert('Invalid selection');
            return;
        }

        window.drawDirectRouteWithSteps(fromBuilding, toBuilding);
    });

    // Make map respond to window resize
    window.addEventListener('resize', () => {
        map.invalidateSize();
    });

    // Function to search building by name
    window.searchBuildingByName = function(searchName) {
        if (!searchName) return;

        // Find matching building (case-insensitive)
        const building = campusBuildings.find(b => 
            b.name.toLowerCase().includes(searchName.toLowerCase()) ||
            b.description.toLowerCase().includes(searchName.toLowerCase())
        );

        if (building) {
            // Pan to building
            map.setView([building.lat, building.lng], 18);
            
            // Open popup
            if (markers[building.id]) {
                markers[building.id].openPopup();
            }

            // Update info section
            const infoSection = document.getElementById('info-section');
            if (infoSection) {
                infoSection.innerHTML = `
                    <h3><i class="fas fa-info-circle"></i> Building Found</h3>
                    <div style="background: rgba(106, 100, 255, 0.08); padding: 12px; border-radius: 8px; border-left: 4px solid #6a64ff;">
                        <p style="margin: 5px 0;"><strong style="color: #6a64ff;">${building.name}</strong></p>
                        <p style="margin: 5px 0; font-size: 12px; color: #666;">${building.description}</p>
                        <p style="margin: 5px 0; font-size: 12px; color: #999;">Category: ${building.category}</p>
                    </div>
                `;
            }

            console.log('🎯 Found building:', building.name);
        } else {
            // Show all buildings if no match found
            console.log('⚠️ Building not found:', searchName);
            
            const infoSection = document.getElementById('info-section');
            if (infoSection) {
                infoSection.innerHTML = `
                    <h3><i class="fas fa-info-circle"></i> Not Found</h3>
                    <p class="info-text">Could not find a building matching "${searchName}"</p>
                `;
            }
        }
    };

    // Function to search photo/building on map
    window.searchPhotoBuildingOnMap = function(photoName) {
        if (window.navigateTo) {
            window.navigateTo('map');
        }
        setTimeout(() => {
            window.searchBuildingByName(photoName);
        }, 300);
    };
});