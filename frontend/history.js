// Search History Management
(function() {
    const STORAGE_KEY = 'campus_navigator_search_history';
    const MAX_HISTORY_ITEMS = 50;

    // Get history from localStorage
    function getHistory() {
        try {
            const data = localStorage.getItem(STORAGE_KEY);
            return data ? JSON.parse(data) : [];
        } catch (error) {
            console.error('Error reading history:', error);
            return [];
        }
    }

    // Save history to localStorage
    function saveHistory(history) {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
        } catch (error) {
            console.error('Error saving history:', error);
        }
    }

    // Add search to history
    window.addToSearchHistory = function(searchTerm) {
        if (!searchTerm || searchTerm.trim() === '') return;

        let history = getHistory();

        // Remove if already exists (to prevent duplicates and move to top)
        history = history.filter(item => item.name.toLowerCase() !== searchTerm.toLowerCase());

        // Add new search
        const newItem = {
            id: Date.now(),
            name: searchTerm,
            timestamp: new Date().toLocaleString(),
            type: 'text'
        };

        history.unshift(newItem);

        // Keep only last MAX_HISTORY_ITEMS
        if (history.length > MAX_HISTORY_ITEMS) {
            history = history.slice(0, MAX_HISTORY_ITEMS);
        }

        saveHistory(history);
        updateHistoryUI();
        console.log('📝 Added to history:', searchTerm);
    };

    // Remove item from history
    window.removeFromHistory = function(id) {
        let history = getHistory();
        history = history.filter(item => item.id !== id);
        saveHistory(history);
        updateHistoryUI();
    };

    // Clear all history
    window.clearAllHistory = function() {
        if (confirm('Are you sure you want to delete all search history? This cannot be undone.')) {
            saveHistory([]);
            updateHistoryUI();
            console.log('🗑️ History cleared');
        }
    };

    // Search on map from history
    window.searchHistoryItem = function(name) {
        if (window.navigateTo) {
            window.navigateTo('map');
        }
        
        if (window.searchBuildingByName) {
            window.searchBuildingByName(name);
        }
    };

    // Update history UI
    function updateHistoryUI() {
        const history = getHistory();
        const historyList = document.getElementById('history-list');
        const emptyState = document.getElementById('empty-history');
        const historyCount = document.getElementById('history-count');
        const clearBtn = document.getElementById('clear-history-btn');

        if (!historyList) return;

        // Update count
        if (historyCount) {
            const count = history.length;
            historyCount.textContent = `${count} search${count !== 1 ? 'es' : ''}`;
        }

        // Show/hide empty state
        if (history.length === 0) {
            historyList.style.display = 'none';
            if (emptyState) emptyState.style.display = 'block';
            if (clearBtn) clearBtn.style.opacity = '0.5';
            if (clearBtn) clearBtn.disabled = true;
            return;
        }

        historyList.style.display = 'block';
        if (emptyState) emptyState.style.display = 'none';
        if (clearBtn) clearBtn.style.opacity = '1';
        if (clearBtn) clearBtn.disabled = false;

        // Render history items
        historyList.innerHTML = history.map(item => `
            <li class="history-item">
                <i class="history-item-icon fas fa-map-location-dot"></i>
                <div class="history-item-content">
                    <div class="history-item-name">${escapeHtml(item.name)}</div>
                    <div class="history-item-meta">
                        <span>${item.timestamp}</span>
                        <span>${item.type || 'search'}</span>
                    </div>
                </div>
                <div class="history-item-actions">
                    <button class="history-item-btn history-item-btn-view" onclick="searchHistoryItem('${item.name}')">
                        <i class="fas fa-map"></i> View
                    </button>
                    <button class="history-item-btn history-item-btn-remove" onclick="removeFromHistory(${item.id})">
                        <i class="fas fa-trash"></i> Remove
                    </button>
                </div>
            </li>
        `).join('');
    }

    // Escape HTML to prevent XSS
    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    // Initialize history
    document.addEventListener('DOMContentLoaded', function() {
        // Set up clear history button
        const clearHistoryBtn = document.getElementById('clear-history-btn');
        if (clearHistoryBtn) {
            clearHistoryBtn.addEventListener('click', function() {
                window.clearAllHistory();
            });
        }

        // Initial UI update
        updateHistoryUI();
        console.log('📋 History initialized');
    });

    // Watch for page visibility to update history UI when history page is shown
    document.addEventListener('visibilitychange', function() {
        if (!document.hidden) {
            const historyPage = document.getElementById('history-page');
            if (historyPage && historyPage.classList.contains('active')) {
                updateHistoryUI();
            }
        }
    });

    // Also update when history page becomes active (using observer)
    const observer = new MutationObserver(function(mutations) {
        mutations.forEach(function(mutation) {
            if (mutation.attributeName === 'class') {
                const historyPage = document.getElementById('history-page');
                if (historyPage && historyPage.classList.contains('active')) {
                    updateHistoryUI();
                }
            }
        });
    });

    document.addEventListener('DOMContentLoaded', function() {
        const historyPage = document.getElementById('history-page');
        if (historyPage) {
            observer.observe(historyPage, { attributes: true });
        }
    });

    // Export updateHistoryUI for external use
    window.updateHistoryUI = updateHistoryUI;
})();