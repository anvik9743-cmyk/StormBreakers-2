// Photo Gallery
(function() {
    let photos = [];

    // Load photos from JSON
    async function loadPhotos() {
        try {
            const response = await fetch('photos.json');
            photos = await response.json();
            renderGallery();
            console.log('✅ Photos loaded:', photos.length, 'items');
        } catch (error) {
            console.error('❌ Failed to load photos:', error);
            // Use fallback data if JSON fails
            photos = getFallbackPhotos();
            renderGallery();
        }
    }

    // Fallback photos data
    function getFallbackPhotos() {
        return [
            {
                id: 1,
                name: "Main Library",
                description: "Central Library - Your gateway to knowledge with extensive collection of books, journals, and digital resources.",
                imageUrl: "https://images.unsplash.com/photo-150784272343-583f20270319?w=400&h=300&fit=crop",
                category: "academic"
            },
            {
                id: 2,
                name: "Computer Lab",
                description: "State-of-the-art computing facility with latest computers and software for research and development.",
                imageUrl: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&h=300&fit=crop",
                category: "academic"
            },
            {
                id: 3,
                name: "Main Cafeteria",
                description: "Delicious dining experience with variety of cuisines serving healthy and tasty meals.",
                imageUrl: "https://images.unsplash.com/photo-1521017432531-fbd92d768814?w=400&h=300&fit=crop",
                category: "dining"
            },
            {
                id: 4,
                name: "Sports Complex",
                description: "Modern gymnasium and sports facilities for fitness and recreational activities.",
                imageUrl: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&h=300&fit=crop",
                category: "recreation"
            },
            {
                id: 5,
                name: "Boys Hostel Block A",
                description: "Comfortable residential accommodation with modern amenities for students.",
                imageUrl: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400&h=300&fit=crop",
                category: "residence"
            },
            {
                id: 6,
                name: "CSE Department",
                description: "Computer Science & Engineering - Leading innovation in software and technology development.",
                imageUrl: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&h=300&fit=crop",
                category: "academic"
            }
        ];
    }

    // Render gallery
    function renderGallery() {
        const gallery = document.getElementById('photo-gallery');
        if (!gallery) return;

        gallery.innerHTML = '';

        photos.forEach(photo => {
            const card = document.createElement('div');
            card.className = 'photo-card';
            card.onclick = function() {
                if (window.searchPhotoBuildingOnMap) {
                    window.searchPhotoBuildingOnMap(photo.name);
                }
            };

            const categoryIcon = getCategoryIcon(photo.category);

            card.innerHTML = `
                <img src="${photo.imageUrl}" alt="${photo.name}" class="photo-image">
                <div class="photo-info">
                    <div class="photo-name">${photo.name}</div>
                    <div class="photo-description">${photo.description}</div>
                    <div class="photo-category">
                        <i class="${categoryIcon}"></i>
                        ${capitalizeFirst(photo.category)}
                    </div>
                </div>
            `;

            gallery.appendChild(card);
        });
    }

    // Get category icon
    function getCategoryIcon(category) {
        const icons = {
            'academic': 'fas fa-book',
            'dining': 'fas fa-utensils',
            'residence': 'fas fa-bed',
            'recreation': 'fas fa-dumbbell',
            'admin': 'fas fa-laptop'
        };
        return icons[category] || 'fas fa-building';
    }

    // Capitalize first letter
    function capitalizeFirst(str) {
        return str.charAt(0).toUpperCase() + str.slice(1);
    }

    // Initialize when page loads
    document.addEventListener('DOMContentLoaded', function() {
        loadPhotos();
    });
})();