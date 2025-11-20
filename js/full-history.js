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
    // Sample data - 12+ portfolio items with correct image assignments
    allPortfolioItems = [
        {
            id: 1,
            title: 'AT GDG - ENSIA',
            date: 'september 23,2025',
            description: 'building a c++ program that can calculate the sum , the product , the substraction of two complex numbers',
            image: '/Monovent/img/portofolio1.jpg',
            tags: ['Web Development', 'UI/UX'],
            category: 'web',
            type: 'Web Development',
            skills: ['C++', 'Programming', 'Algorithms'],
            links: {
                github: '',
                demo: '',
                documentation: ''
            }
        },
        {
            id: 2,
            title: 'AT ETC - ENSIA',
            date: 'october 07,2025',
            description: 'helping in the organisation of the event and designing the posters and the flyers ',
            image: '/Monovent/img/portofolio2.jpg',
            tags: ['Mobile App', 'React Native'],
            category: 'mobile',
            type: 'Mobile App',
            skills: ['React Native', 'Design', 'Event Management'],
            links: {
                github: '',
                demo: '',
                documentation: ''
            }
        },
        {
            id: 3,
            title: 'AT ABC - NHSM',
            date: 'november 19,2025',
            description: 'building a website that help students in universities to do their mathematical homeworks',
            image: '/Monovent/img/portofolio3.jpg',
            tags: ['UI/UX Design', 'Figma'],
            category: 'design',
            type: 'UI/UX Design',
            skills: ['Web Design', 'Figma', 'UI/UX'],
            links: {
                github: '',
                demo: '',
                documentation: ''
            }
        },
        {
            id: 4,
            title: 'AT EBEC - ENSIA',
            date: 'decomber 31,2025',
            description: 'designing a website for managing events and searching for more informations',
            image: '/Monovent/img/portofolio4.jpg',
            tags: ['Web Development', 'JavaScript'],
            category: 'web',
            type: 'Web Development',
            skills: ['JavaScript', 'Web Development', 'Event Management'],
            links: {
                github: '',
                demo: '',
                documentation: ''
            }
        },
        {
            id: 5,
            title: 'Web App - Tech Startup',
            date: 'january 15,2026',
            description: 'Built a full-stack web application with React and Node.js that serves thousands of users daily',
            image: '/Monovent/img/portofolio1.jpg', // Same as project 1
            tags: ['React', 'Node.js', 'MongoDB'],
            category: 'web',
            type: 'Web Development',
            skills: ['React', 'Node.js', 'MongoDB', 'Full-stack'],
            links: {
                github: '',
                demo: '',
                documentation: ''
            }
        },
        {
            id: 6,
            title: 'Mobile Banking App',
            date: 'february 28,2026',
            description: 'Developed a secure mobile banking application with biometric authentication and real-time notifications',
            image: '/Monovent/img/portofolio2.jpg', // Same as project 2
            tags: ['React Native', 'Firebase', 'Security'],
            category: 'mobile',
            type: 'Mobile App',
            skills: ['React Native', 'Firebase', 'Security', 'Biometrics'],
            links: {
                github: '',
                demo: '',
                documentation: ''
            }
        },
        {
            id: 7,
            title: 'E-commerce Platform',
            date: 'march 12,2026',
            description: 'Created a responsive e-commerce platform with payment integration and inventory management',
            image: '/Monovent/img/portofolio3.jpg', // Same as project 3
            tags: ['Vue.js', 'Stripe', 'AWS'],
            category: 'web',
            type: 'Web Development',
            skills: ['Vue.js', 'Stripe', 'AWS', 'E-commerce'],
            links: {
                github: '',
                demo: '',
                documentation: ''
            }
        },
        {
            id: 8,
            title: 'Healthcare Dashboard',
            date: 'april 05,2026',
            description: 'Designed and developed a healthcare dashboard for patient monitoring and data visualization',
            image: '/Monovent/img/portofolio4.jpg', // Same as project 4
            tags: ['Dashboard', 'Healthcare', 'Data Viz'],
            category: 'design',
            type: 'UI/UX Design',
            skills: ['Dashboard Design', 'Healthcare', 'Data Visualization'],
            links: {
                github: '',
                demo: '',
                documentation: ''
            }
        },
        {
            id: 9,
            title: 'Social Media Analytics',
            date: 'may 20,2026',
            description: 'Built analytics tools for social media platforms with real-time data processing',
            image: '/Monovent/img/portofolio1.jpg', // Same as project 1
            tags: ['Analytics', 'Python', 'API'],
            category: 'web',
            type: 'Web Development',
            skills: ['Analytics', 'Python', 'API', 'Data Processing'],
            links: {
                github: '',
                demo: '',
                documentation: ''
            }
        },
        {
            id: 10,
            title: 'IoT Smart Home App',
            date: 'june 08,2026',
            description: 'Mobile application for controlling smart home devices with voice commands and automation',
            image: '/Monovent/img/portofolio2.jpg', // Same as project 2
            tags: ['IoT', 'Mobile', 'Automation'],
            category: 'mobile',
            type: 'Mobile App',
            skills: ['IoT', 'Mobile Development', 'Automation', 'Voice Control'],
            links: {
                github: '',
                demo: '',
                documentation: ''
            }
        },
        {
            id: 11,
            title: 'Educational Platform',
            date: 'july 15,2026',
            description: 'Online learning platform with video streaming, quizzes, and progress tracking',
            image: '/Monovent/img/portofolio3.jpg', // Same as project 3
            tags: ['Education', 'Video', 'Learning'],
            category: 'web',
            type: 'Web Development',
            skills: ['Education', 'Video Streaming', 'E-learning', 'Progress Tracking'],
            links: {
                github: '',
                demo: '',
                documentation: ''
            }
        },
        {
            id: 12,
            title: 'Fitness Tracking App',
            date: 'august 22,2026',
            description: 'Comprehensive fitness app with workout plans, nutrition tracking, and community features',
            image: '/Monovent/img/portofolio4.jpg', // Same as project 4
            tags: ['Fitness', 'Health', 'Community'],
            category: 'mobile',
            type: 'Mobile App',
            skills: ['Fitness', 'Health Tracking', 'Community', 'Nutrition'],
            links: {
                github: '',
                demo: '',
                documentation: ''
            }
        }
    ];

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

    itemsToShow.forEach((item, index) => {
        const cardHTML = `
            <div class="full-card" data-category="${item.category}">
                <div class="full-card-image">
                    <img src="${item.image}" alt="${item.title}" onerror="this.src='../images/default-project.jpg'">
                </div>
                <div class="full-card-content">
                    <div class="full-card-title">${item.title}</div>
                    <div class="full-card-date">${item.date}</div>
                    <div class="full-card-text">${item.description}</div>
                    <div class="full-card-tags">
                        ${item.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                    </div>
                    <div class="full-card-actions">
                        <button class="action-btn edit-btn" onclick="editProject(${item.id})">Edit</button>
                    </div>
                </div>
            </div>
        `;
        portfolioGrid.innerHTML += cardHTML;
    });
    updateLoadMoreButton();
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
    const project = allPortfolioItems.find(item => item.id === projectId);
    if (project) {
        // Save the specific project data to localStorage so edit-history.js can find it
        const projectData = {
            id: project.id,
            title: project.title,
            date: project.date,
            description: project.description,
            image: project.image,
            type: project.type || 'Web Development',
            skills: project.skills || project.tags || [],
            links: project.links || {
                github: '',
                demo: '',
                documentation: ''
            }
        };
        
        // Save to localStorage so edit-history.js can load it
        localStorage.setItem('currentEditProject', JSON.stringify(projectData));
        
        // Redirect to edit page with the project ID
        window.location.href = `edit-history.html?id=${projectId}&returnTo=history`;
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