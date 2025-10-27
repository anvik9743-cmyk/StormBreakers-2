// Navigation and Page Management
(function() {
    // Global function to navigate between pages
    window.navigateTo = function(pageName) {
        // Hide all pages
        document.querySelectorAll('.page').forEach(page => {
            page.classList.remove('active');
        });

        // Show selected page
        const selectedPage = document.getElementById(pageName + '-page');
        if (selectedPage) {
            selectedPage.classList.add('active');
        }

        // Update nav links
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
        });
        
        const activeLink = document.querySelector(`[data-page="${pageName}"]`);
        if (activeLink) {
            activeLink.classList.add('active');
        }

        // Scroll to top
        window.scrollTo(0, 0);
    };

    // Handle nav link clicks
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            const pageName = this.getAttribute('data-page');
            if (pageName) {
                navigateTo(pageName);
            }
        });
    });

    // Handle hash navigation
    window.addEventListener('hashchange', function() {
        const hash = window.location.hash.slice(1) || 'home';
        navigateTo(hash);
    });

    // Initialize with home page
    if (!window.location.hash) {
        navigateTo('home');
    }
})();