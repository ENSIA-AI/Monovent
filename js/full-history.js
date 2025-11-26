let allPortfolioItems = [];
let displayedItems = 8;
const itemsPerLoad = 8;

document.addEventListener('DOMContentLoaded', function() {
    loadAllPortfolioItems();
    setupSearch();
    setupSorting();
    setupLoadMore();
});

function loadAllPortfolioItems() {
    // Try to load from historyData (same source as user_profile.html)
    const savedHistory = localStorage.getItem('historyData');
    
    if (savedHistory) {
        try {
            allPortfolioItems = JSON.parse(savedHistory);
            console.log('Loaded history items from localStorage:', allPortfolioItems);
            updateItemCount();
            renderPortfolioItems();
            return;
        } catch (error) {
            console.error('Error loading from localStorage:', error);
        }
    }

    // If no saved data, use sample data but convert to same format
    allPortfolioItems = [
        {
            id: '0',
            title: 'AT GDG - ENSIA',
            date: '2025-09-23',
            description: 'building a c++ program that can calculate the sum , the product , the substraction of two complex numbers',
            image: '/Monovent/img/portofolio1.jpg',
            type: 'Web Development',
            skills: ['C++', 'Programming', 'Algorithms'],
            links: {
                github: '',
                demo: '',
                documentation: ''
            }
        },
        {
            id: '1', 
            title: 'AT ETC - ENSIA',
            date: '2025-10-07',
            description: 'helping in the organisation of the event and designing the posters and the flyers',
            image: '/Monovent/img/portofolio2.jpg',
            type: 'Web Development',
            skills: ['React Native', 'Design', 'Event Management'],
            links: {
                github: '',
                demo: '',
                documentation: ''
            }
        },
        {
            id: '2',
            title: 'AT ABC - NHSM',
            date: '2025-11-19',
            description: 'building a website that help students in universities to do their mathematical homeworks',
            image: '/Monovent/img/portofolio3.jpg',
            type: 'Web Development',
            skills: ['Web Design', 'Figma', 'UI/UX'],
            links: {
                github: '',
                demo: '',
                documentation: ''
            }
        },
        {
            id: '3',
            title: 'AT EBEC - ENSIA',
            date: '2025-12-31',
            description: 'designing a website for managing events and searching for more informations',
            image: '/Monovent/img/portofolio4.jpg',
            type: 'Web Development',
            skills: ['JavaScript', 'Web Development', 'Event Management'],
            links: {
                github: '',
                demo: '',
                documentation: ''
            }
        },
        // Add more sample items with the same format
        {
            id: '4',
            title: 'Web App - Tech Startup',
            date: '2026-01-15',
            description: 'Built a full-stack web application with React and Node.js that serves thousands of users daily',
            image: '/Monovent/img/portofolio1.jpg',
            type: 'Web Development',
            skills: ['React', 'Node.js', 'MongoDB', 'Full-stack'],
            links: {
                github: '',
                demo: '',
                documentation: ''
            }
        },
        {
            id: '5',
            title: 'Mobile Banking App',
            date: '2026-02-28',
            description: 'Developed a secure mobile banking application with biometric authentication and real-time notifications',
            image: '/Monovent/img/portofolio2.jpg',
            type: 'Mobile App',
            skills: ['React Native', 'Firebase', 'Security', 'Biometrics'],
            links: {
                github: '',
                demo: '',
                documentation: ''
            }
        },
        {
            id: '6',
            title: 'E-commerce Platform',
            date: '2026-03-12',
            description: 'Created a responsive e-commerce platform with payment integration and inventory management',
            image: '/Monovent/img/portofolio3.jpg',
            type: 'Web Development',
            skills: ['Vue.js', 'Stripe', 'AWS', 'E-commerce'],
            links: {
                github: '',
                demo: '',
                documentation: ''
            }
        },
        {
            id: '7',
            title: 'Healthcare Dashboard',
            date: '2026-04-05',
            description: 'Designed and developed a healthcare dashboard for patient monitoring and data visualization',
            image: '/Monovent/img/portofolio4.jpg',
            type: 'UI/UX Design',
            skills: ['Dashboard Design', 'Healthcare', 'Data Visualization'],
            links: {
                github: '',
                demo: '',
                documentation: ''
            }
        },
        {
            id: '8',
            title: 'Social Media Analytics',
            date: '2026-05-20',
            description: 'Built analytics tools for social media platforms with real-time data processing',
            image: '/Monovent/img/portofolio1.jpg',
            type: 'Web Development',
            skills: ['Analytics', 'Python', 'API', 'Data Processing'],
            links: {
                github: '',
                demo: '',
                documentation: ''
            }
        },
        {
            id: '9',
            title: 'IoT Smart Home App',
            date: '2026-06-08',
            description: 'Mobile application for controlling smart home devices with voice commands and automation',
            image: '/Monovent/img/portofolio2.jpg',
            type: 'Mobile App',
            skills: ['IoT', 'Mobile Development', 'Automation', 'Voice Control'],
            links: {
                github: '',
                demo: '',
                documentation: ''
            }
        },
        {
            id: '10',
            title: 'Educational Platform',
            date: '2026-07-15',
            description: 'Online learning platform with video streaming, quizzes, and progress tracking',
            image: '/Monovent/img/portofolio3.jpg',
            type: 'Web Development',
            skills: ['Education', 'Video Streaming', 'E-learning', 'Progress Tracking'],
            links: {
                github: '',
                demo: '',
                documentation: ''
            }
        },
        {
            id: '11',
            title: 'Fitness Tracking App',
            date: '2026-08-22',
            description: 'Comprehensive fitness app with workout plans, nutrition tracking, and community features',
            image: '/Monovent/img/portofolio4.jpg',
            type: 'Mobile App',
            skills: ['Fitness', 'Health Tracking', 'Community', 'Nutrition'],
            links: {
                github: '',
                demo: '',
                documentation: ''
            }
        }
    ];

    // Save to localStorage using the same key as user_profile.html
    localStorage.setItem('historyData', JSON.stringify(allPortfolioItems));
    updateItemCount();
    renderPortfolioItems();
}

function renderPortfolioItems(itemsToShow = allPortfolioItems.slice(0, displayedItems)) {
    const portfolioGrid = document.getElementById('portfolioGrid');
    
    if (itemsToShow.length === 0) {
        portfolioGrid.innerHTML = `
            <div class="no-results">
                <h3>No projects found</h3>
                <p>Try adjusting your search or filters</p>
            </div>
        `;
        return;
    }

    portfolioGrid.innerHTML = '';

    itemsToShow.forEach((item) => {
        const cardHTML = `
            <div class="full-card">
                <div class="full-card-image">
                    <img src="${item.image}" alt="${item.title}" onerror="this.src='/Monovent/img/portofolio1.jpg'">
                </div>
                <div class="full-card-content">
                    <div class="full-card-title">${item.title}</div>
                    <div class="full-card-date">${formatHistoryDate(item.date)}</div>
                    <div class="full-card-text">${item.description}</div>
                    <div class="full-card-tags">
                        ${(item.skills || []).map(skill => `<span class="tag">${skill}</span>`).join('')}
                    </div>
                    <div class="full-card-actions">
                        <button class="action-btn edit-btn" onclick="editProject('${item.id}')">Edit</button>
                    </div>
                </div>
            </div>
        `;
        portfolioGrid.innerHTML += cardHTML;
    });
    updateLoadMoreButton();
}

// Add this helper function to format dates
function formatHistoryDate(dateString) {
    if (!dateString) return '';
    try {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    } catch (e) {
        return dateString;
    }
}

function setupSearch() {
    const searchInput = document.getElementById('searchInput');
    
    searchInput.addEventListener('input', function() {
        const searchTerm = this.value.toLowerCase().trim();
        
        if (searchTerm === '') {
            displayedItems = 8;
            renderPortfolioItems(allPortfolioItems.slice(0, displayedItems));
        } else {
            const filteredItems = allPortfolioItems.filter(item => 
                item.title.toLowerCase().includes(searchTerm) ||
                item.description.toLowerCase().includes(searchTerm) ||
                item.tags.some(tag => tag.toLowerCase().includes(searchTerm))
            );
            renderPortfolioItems(filteredItems);
        }
        
        updateItemCount();
    });
}

function setupSorting() {
    const sortSelect = document.getElementById('sortSelect');
    
    sortSelect.addEventListener('change', function() {
        const sortBy = this.value;
        
        switch(sortBy) {
            case 'newest':
                allPortfolioItems.sort((a, b) => new Date(b.date) - new Date(a.date));
                break;
            case 'oldest':
                allPortfolioItems.sort((a, b) => new Date(a.date) - new Date(b.date));
                break;
            case 'name':
                allPortfolioItems.sort((a, b) => a.title.localeCompare(b.title));
                break;
        }
        
        displayedItems = 8;
        renderPortfolioItems(allPortfolioItems.slice(0, displayedItems));
        updateItemCount();
    });
}

function setupLoadMore() {
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    
    loadMoreBtn.addEventListener('click', function() {
        displayedItems += itemsPerLoad;
        renderPortfolioItems(allPortfolioItems.slice(0, displayedItems));
    });
}

function updateLoadMoreButton() {
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    
    if (displayedItems >= allPortfolioItems.length) {
        loadMoreBtn.disabled = true;
        loadMoreBtn.textContent = 'All Projects Loaded';
    } else {
        loadMoreBtn.disabled = false;
        loadMoreBtn.textContent = `Load More (${allPortfolioItems.length - displayedItems} remaining)`;
    }
}

function updateItemCount() {
    const itemCount = document.getElementById('itemCount');
    const currentItems = Math.min(displayedItems, allPortfolioItems.length);
    itemCount.textContent = `${currentItems} of ${allPortfolioItems.length}`;
}

function editProject(projectId) {
    // Find the project in the current array
    const project = allPortfolioItems.find(item => item.id == projectId);
    
    if (project) {
        // Prepare the data for editing
        const projectData = {
            id: project.id,
            title: project.title,
            date: project.date,
            description: project.description,
            image: project.image,
            type: project.type || 'Web Development',
            skills: project.skills || [],
            links: project.links || {
                github: '',
                demo: '',
                documentation: ''
            }
        };
        
        // Save to localStorage so edit-history.js can load it
        localStorage.setItem('currentHistoryEdit', JSON.stringify(projectData));
        
        // Redirect to edit page
        window.location.href = `edit-history.html?id=${projectId}&returnTo=history`;
    } else {
        console.error('Project not found:', projectId);
        alert('Project not found!');
    }
}

function loadFromLocalStorage() {
    const savedItems = localStorage.getItem('portfolioItems');
    if (savedItems) {
        const parsedItems = JSON.parse(savedItems);
        allPortfolioItems = [...parsedItems, ...allPortfolioItems];
        updateItemCount();
        renderPortfolioItems();
    }
}

loadFromLocalStorage();