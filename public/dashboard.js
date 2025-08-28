class Dashboard {
    constructor() {
        this.init();
    }

    init() {
        this.checkAuthentication();
        this.setupEventListeners();
        this.loadUserInfo();
    }

    checkAuthentication() {
        const token = localStorage.getItem('authToken');
        if (!token) {
            window.location.href = '/';
            return;
        }
    }

    setupEventListeners() {
        // Logout button
        const logoutBtn = document.getElementById('logoutBtn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', () => this.handleLogout());
        }

        // Shop selection
        const shopSelect = document.getElementById('shopSelect');
        if (shopSelect) {
            shopSelect.addEventListener('change', (e) => this.handleShopChange(e));
        }
    }

    loadUserInfo() {
        const userData = JSON.parse(localStorage.getItem('userData') || '{}');
        const userInfo = document.getElementById('userInfo');
        
        if (userInfo && userData.username) {
            userInfo.textContent = `Welcome, ${userData.username} (${userData.role})`;
        }

        // Set shop selection based on user permissions
        const shopSelect = document.getElementById('shopSelect');
        if (shopSelect && userData.assigned_shop) {
            shopSelect.value = userData.assigned_shop;
            
            // Disable selection if user only has access to one shop
            if (userData.assigned_shop !== 'both') {
                shopSelect.disabled = true;
            }
        }
    }

    handleLogout() {
        localStorage.removeItem('authToken');
        localStorage.removeItem('userData');
        window.location.href = '/';
    }

    handleShopChange(e) {
        console.log('Selected shop:', e.target.value);
        // This will be used later to filter data by shop
    }
}

// Function to show different sections
function showSection(sectionName) {
    // Hide all sections
    const sections = document.querySelectorAll('.content-section');
    sections.forEach(section => section.classList.add('hidden'));
    
    // Show selected section
    const selectedSection = document.getElementById(sectionName + 'Section');
    if (selectedSection) {
        selectedSection.classList.remove('hidden');
    }
}

// Initialize dashboard when page loads
document.addEventListener('DOMContentLoaded', () => {
    new Dashboard();
});