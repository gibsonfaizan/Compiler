// Application Data
const appData = {
  "problems": [
    {
      "id": 1,
      "title": "Two Sum",
      "difficulty": "Easy",
      "tags": ["Array", "Hash Table"],
      "submissions": 1247,
      "solvedCount": 892,
      "description": "Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target. You may assume that each input would have exactly one solution, and you may not use the same element twice.",
      "examples": [
        {
          "input": "nums = [2,7,11,15], target = 9",
          "output": "[0,1]",
          "explanation": "Because nums[0] + nums[1] == 9, we return [0, 1]."
        },
        {
          "input": "nums = [3,2,4], target = 6", 
          "output": "[1,2]"
        }
      ],
      "constraints": ["2 ≤ nums.length ≤ 10⁴", "-10⁹ ≤ nums[i] ≤ 10⁹", "-10⁹ ≤ target ≤ 10⁹"]
    },
    {
      "id": 2,
      "title": "Palindrome Number",
      "difficulty": "Easy",
      "tags": ["Math"],
      "submissions": 1156,
      "solvedCount": 743,
      "description": "Given an integer x, return true if x is palindrome integer. An integer is a palindrome when it reads the same backward as forward.",
      "examples": [
        {
          "input": "x = 121",
          "output": "true",
          "explanation": "121 reads as 121 from left to right and from right to left."
        }
      ],
      "constraints": ["-2³¹ ≤ x ≤ 2³¹ - 1"]
    },
    {
      "id": 3,
      "title": "Longest Substring Without Repeating Characters",
      "difficulty": "Medium",
      "tags": ["Hash Table", "String", "Sliding Window"],
      "submissions": 934,
      "solvedCount": 567,
      "description": "Given a string s, find the length of the longest substring without repeating characters.",
      "examples": [
        {
          "input": "s = \"abcabcbb\"",
          "output": "3",
          "explanation": "The answer is \"abc\", with the length of 3."
        }
      ],
      "constraints": ["0 ≤ s.length ≤ 5 * 10⁴"]
    },
    {
      "id": 4,
      "title": "Median of Two Sorted Arrays",
      "difficulty": "Hard",
      "tags": ["Array", "Binary Search", "Divide and Conquer"],
      "submissions": 672,
      "solvedCount": 234,
      "description": "Given two sorted arrays nums1 and nums2 of size m and n respectively, return the median of the two sorted arrays.",
      "examples": [
        {
          "input": "nums1 = [1,3], nums2 = [2]",
          "output": "2.00000",
          "explanation": "merged array = [1,2,3] and median is 2."
        }
      ],
      "constraints": ["nums1.length == m", "nums2.length == n"]
    },
    {
      "id": 5,
      "title": "Valid Parentheses",
      "difficulty": "Easy", 
      "tags": ["String", "Stack"],
      "submissions": 1342,
      "solvedCount": 1089,
      "description": "Given a string s containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid.",
      "examples": [
        {
          "input": "s = \"()\"",
          "output": "true"
        },
        {
          "input": "s = \"()[]{}\"",
          "output": "true"
        }
      ],
      "constraints": ["1 ≤ s.length ≤ 10⁴"]
    },
    {
      "id": 6,
      "title": "Merge Two Sorted Lists",
      "difficulty": "Easy",
      "tags": ["Linked List", "Recursion"],
      "submissions": 987,
      "solvedCount": 756,
      "description": "You are given the heads of two sorted linked lists list1 and list2. Merge the two lists in a one sorted list.",
      "examples": [
        {
          "input": "list1 = [1,2,4], list2 = [1,3,4]",
          "output": "[1,1,2,3,4,4]"
        }
      ],
      "constraints": ["The number of nodes in both lists is in the range [0, 50]"]
    },
    {
      "id": 7,
      "title": "3Sum",
      "difficulty": "Medium",
      "tags": ["Array", "Two Pointers", "Sorting"],
      "submissions": 823,
      "solvedCount": 445,
      "description": "Given an integer array nums, return all the triplets [nums[i], nums[j], nums[k]] such that i != j, i != k, and j != k, and nums[i] + nums[j] + nums[k] == 0.",
      "examples": [
        {
          "input": "nums = [-1,0,1,2,-1,-4]",
          "output": "[[-1,-1,2],[-1,0,1]]"
        }
      ],
      "constraints": ["3 ≤ nums.length ≤ 3000"]
    },
    {
      "id": 8,
      "title": "Container With Most Water",
      "difficulty": "Medium",
      "tags": ["Array", "Two Pointers"],
      "submissions": 756,
      "solvedCount": 523,
      "description": "You are given an integer array height of length n. Find two lines that together with the x-axis form a container that contains the most water.",
      "examples": [
        {
          "input": "height = [1,8,6,2,5,4,8,3,7]",
          "output": "49"
        }
      ],
      "constraints": ["n == height.length", "2 ≤ n ≤ 10⁵"]
    },
    {
      "id": 9,
      "title": "Regular Expression Matching",
      "difficulty": "Hard",
      "tags": ["String", "Dynamic Programming", "Recursion"],
      "submissions": 445,
      "solvedCount": 156,
      "description": "Given an input string s and a pattern p, implement regular expression matching with support for '.' and '*'.",
      "examples": [
        {
          "input": "s = \"aa\", p = \"a\"",
          "output": "false"
        },
        {
          "input": "s = \"aa\", p = \"a*\"",
          "output": "true"
        }
      ],
      "constraints": ["1 ≤ s.length ≤ 20", "1 ≤ p.length ≤ 30"]
    },
    {
      "id": 10,
      "title": "Climbing Stairs",
      "difficulty": "Easy",
      "tags": ["Math", "Dynamic Programming", "Memoization"],
      "submissions": 1134,
      "solvedCount": 934,
      "description": "You are climbing a staircase. It takes n steps to reach the top. Each time you can climb 1 or 2 steps. In how many distinct ways can you climb to the top?",
      "examples": [
        {
          "input": "n = 2",
          "output": "2",
          "explanation": "There are two ways: 1+1 steps, or 2 steps."
        }
      ],
      "constraints": ["1 ≤ n ≤ 45"]
    }
  ],
  "contest": {
    "title": "CodeVerse Weekly Challenge #47",
    "description": "Join thousands of coders in this week's algorithmic battle",
    "startTime": "2025-10-08T14:00:00Z",
    "endTime": "2025-10-08T16:30:00Z",
    "participants": 2847,
    "problems": [
      {"id": 1, "title": "Array Manipulation", "difficulty": "Easy", "solved": 1234},
      {"id": 2, "title": "Tree Traversal", "difficulty": "Medium", "solved": 567},
      {"id": 3, "title": "Graph Algorithms", "difficulty": "Hard", "solved": 123}
    ],
    "leaderboard": [
      {"rank": 1, "username": "algorithm_ninja", "score": 2847, "solved": 3, "time": "01:23:45", "country": "IN"},
      {"rank": 2, "username": "code_samurai", "score": 2834, "solved": 3, "time": "01:25:12", "country": "US"},
      {"rank": 3, "username": "byte_wizard", "score": 2821, "solved": 3, "time": "01:27:33", "country": "CN"},
      {"rank": 4, "username": "logic_master", "score": 1987, "solved": 2, "time": "00:58:21", "country": "DE"},
      {"rank": 5, "username": "data_dynamo", "score": 1965, "solved": 2, "time": "01:02:17", "country": "BR"},
      {"rank": 6, "username": "syntax_sage", "score": 1943, "solved": 2, "time": "01:05:44", "country": "JP"},
      {"rank": 7, "username": "debug_deity", "score": 1234, "solved": 1, "time": "00:31:15", "country": "UK"},
      {"rank": 8, "username": "recursion_rebel", "score": 1189, "solved": 1, "time": "00:35:28", "country": "CA"}
    ]
  },
  "userProfile": {
    "username": "code_explorer",
    "firstName": "Alex",
    "lastName": "Johnson", 
    "email": "alex@codeverse.com",
    "joinDate": "2024-08-15",
    "problemsSolved": 67,
    "totalProblems": 150,
    "accuracy": 82.3,
    "currentStreak": 15,
    "maxStreak": 23,
    "globalRank": 1247,
    "contestRating": 1634,
    "badges": [
      {"name": "Problem Solver", "icon": "🏆", "earned": "2024-09-01"},
      {"name": "Speed Demon", "icon": "⚡", "earned": "2024-09-15"},
      {"name": "Consistent Coder", "icon": "🔥", "earned": "2024-10-01"},
      {"name": "Contest Warrior", "icon": "⚔️", "earned": "2024-10-05"}
    ],
    "skillsProgress": {
      "Arrays": 85,
      "Strings": 78, 
      "Dynamic Programming": 65,
      "Graphs": 72,
      "Trees": 88,
      "Math": 91
    },
    "recentSubmissions": [
      {"id": 1, "problemTitle": "Two Sum", "language": "Python", "status": "Accepted", "runtime": "68ms", "memory": "15.2MB", "timestamp": "2025-10-08T20:15:00Z"},
      {"id": 2, "problemTitle": "Valid Parentheses", "language": "Java", "status": "Accepted", "runtime": "1ms", "memory": "41.8MB", "timestamp": "2025-10-08T19:45:00Z"},
      {"id": 3, "problemTitle": "3Sum", "language": "C++", "status": "Time Limit Exceeded", "runtime": "TLE", "memory": "N/A", "timestamp": "2025-10-08T19:20:00Z"},
      {"id": 4, "problemTitle": "Container With Most Water", "language": "Python", "status": "Wrong Answer", "runtime": "52ms", "memory": "16.1MB", "timestamp": "2025-10-08T18:55:00Z"},
      {"id": 5, "problemTitle": "Climbing Stairs", "language": "JavaScript", "status": "Accepted", "runtime": "76ms", "memory": "42.3MB", "timestamp": "2025-10-08T18:30:00Z"}
    ]
  },
  "languages": [
    {"value": "python", "label": "Python 3.9", "icon": "🐍"},
    {"value": "java", "label": "Java 17", "icon": "☕"},
    {"value": "cpp", "label": "C++ 17", "icon": "⚡"},
    {"value": "javascript", "label": "Node.js 18", "icon": "🟨"},
    {"value": "c", "label": "C (GCC)", "icon": "🔧"},
    {"value": "go", "label": "Go 1.19", "icon": "🐹"}
  ],
  "platformStats": {
    "totalUsers": 47832,
    "problemsSolved": 234567,
    "contestsHeld": 156,
    "activeCommunity": 12847
  }
};

// Application State
let currentPage = 'home';
let currentTheme = 'dark';
let filteredProblems = appData.problems;
let currentProblem = null;
let contestEndTime = new Date(appData.contest.endTime);
let isMobile = window.innerWidth < 768;

// Mobile-specific state
let mobileMenuOpen = false;
let mobileFiltersOpen = false;
let touchStartX = 0;
let touchStartY = 0;

// DOM Elements
const pages = document.querySelectorAll('.page');
const navLinks = document.querySelectorAll('.nav-link');
const themeToggle = document.getElementById('themeToggle');
const problemsGrid = document.querySelector('.problems-grid');
const filterTags = document.querySelectorAll('.filter-tag');
const searchInput = document.getElementById('problemSearch');

// Mobile-specific elements
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navMenu = document.getElementById('navMenu');
const mobileMenuOverlay = document.getElementById('mobileMenuOverlay');
const mobileFilterBtn = document.getElementById('mobileFilterBtn');
const filtersSidebar = document.querySelector('.filters-sidebar');
const filtersToggle = document.getElementById('filtersToggle');

// Initialize Application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupEventListeners();
    setupMobileEventListeners();
    createParticles();
    animateCounters();
    renderProblems();
    renderProfile();
    renderContest();
    startContestTimer();
    handleResize();
});

// Initialize App
function initializeApp() {
    // Set theme based on system preference
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    currentTheme = prefersDark ? 'dark' : 'light';
    document.documentElement.setAttribute('data-color-scheme', currentTheme);
    updateThemeIcon();
    
    // Show current page
    showPage(currentPage);
    
    // Update mobile state
    updateMobileState();
}

// Setup Event Listeners
function setupEventListeners() {
    // Navigation
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const page = link.getAttribute('data-page');
            showPage(page);
            updateActiveNavLink(link);
            
            // Close mobile menu on navigation
            if (mobileMenuOpen) {
                closeMobileMenu();
            }
        });
    });

    // Theme toggle
    themeToggle.addEventListener('click', toggleTheme);

    // Problem search
    if (searchInput) {
        searchInput.addEventListener('input', debounce(searchProblems, 300));
    }

    // Filter tags
    filterTags.forEach(tag => {
        tag.addEventListener('click', () => {
            handleFilterClick(tag);
        });
    });

    // Problem cards click
    document.addEventListener('click', (e) => {
        const problemCard = e.target.closest('.problem-card');
        if (problemCard) {
            const problemId = parseInt(problemCard.getAttribute('data-problem-id'));
            openProblem(problemId);
        }
    });

    // Run code button
    const runCodeBtn = document.getElementById('runCode');
    if (runCodeBtn) {
        runCodeBtn.addEventListener('click', runCode);
    }

    // Reset code button
    const resetCodeBtn = document.getElementById('resetCode');
    if (resetCodeBtn) {
        resetCodeBtn.addEventListener('click', resetCode);
    }

    // Magnetic button effect (desktop only)
    document.querySelectorAll('.btn-magnetic').forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            if (!isMobile) {
                const rect = btn.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;
                
                btn.style.transform = `perspective(1000px) rotateX(${-y / 10}deg) rotateY(${x / 10}deg) translateZ(20px)`;
            }
        });

        btn.addEventListener('mouseleave', () => {
            if (!isMobile) {
                btn.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)';
            }
        });
    });

    // CTA buttons navigation
    document.querySelectorAll('[data-page]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            if (btn.hasAttribute('data-page')) {
                e.preventDefault();
                const page = btn.getAttribute('data-page');
                showPage(page);
                updateActiveNavLink(document.querySelector(`[data-page="${page}"]`));
            }
        });
    });

    // Window resize handler
    window.addEventListener('resize', debounce(handleResize, 100));
    
    // Orientation change handler
    window.addEventListener('orientationchange', () => {
        setTimeout(handleResize, 100);
    });
}

// Mobile-specific Event Listeners
function setupMobileEventListeners() {
    // Mobile menu button
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', toggleMobileMenu);
    }

    // Mobile menu overlay
    if (mobileMenuOverlay) {
        mobileMenuOverlay.addEventListener('click', closeMobileMenu);
    }

    // Mobile filter button
    if (mobileFilterBtn) {
        mobileFilterBtn.addEventListener('click', toggleMobileFilters);
    }

    // Filters toggle button
    if (filtersToggle) {
        filtersToggle.addEventListener('click', closeMobileFilters);
    }

    // Touch events for swipe gestures
    document.addEventListener('touchstart', handleTouchStart, { passive: true });
    document.addEventListener('touchmove', handleTouchMove, { passive: false });
    document.addEventListener('touchend', handleTouchEnd, { passive: true });

    // Prevent zoom on double tap for iOS
    let lastTouchEnd = 0;
    document.addEventListener('touchend', (e) => {
        const now = (new Date()).getTime();
        if (now - lastTouchEnd <= 300) {
            e.preventDefault();
        }
        lastTouchEnd = now;
    }, false);

    // Handle keyboard show/hide on mobile
    if (window.visualViewport) {
        window.visualViewport.addEventListener('resize', handleViewportResize);
    }
}

// Mobile Menu Functions
function toggleMobileMenu() {
    if (mobileMenuOpen) {
        closeMobileMenu();
    } else {
        openMobileMenu();
    }
}

function openMobileMenu() {
    mobileMenuOpen = true;
    mobileMenuBtn.classList.add('active');
    navMenu.classList.add('active');
    mobileMenuOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeMobileMenu() {
    mobileMenuOpen = false;
    mobileMenuBtn.classList.remove('active');
    navMenu.classList.remove('active');
    mobileMenuOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

// Mobile Filter Functions
function toggleMobileFilters() {
    if (mobileFiltersOpen) {
        closeMobileFilters();
    } else {
        openMobileFilters();
    }
}

function openMobileFilters() {
    mobileFiltersOpen = true;
    filtersSidebar.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeMobileFilters() {
    mobileFiltersOpen = false;
    filtersSidebar.classList.remove('active');
    document.body.style.overflow = '';
}

// Touch Gesture Handlers
function handleTouchStart(e) {
    if (e.touches.length === 1) {
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
    }
}

function handleTouchMove(e) {
    // Prevent default scrolling when mobile menu is open
    if (mobileMenuOpen || mobileFiltersOpen) {
        e.preventDefault();
    }
}

function handleTouchEnd(e) {
    if (!e.changedTouches || e.changedTouches.length !== 1) return;

    const touchEndX = e.changedTouches[0].clientX;
    const touchEndY = e.changedTouches[0].clientY;
    const deltaX = touchEndX - touchStartX;
    const deltaY = touchEndY - touchStartY;

    // Minimum swipe distance
    const minSwipeDistance = 50;
    
    // Check if it's a horizontal swipe
    if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > minSwipeDistance) {
        // Right swipe - open mobile menu
        if (deltaX > 0 && touchStartX < 50 && !mobileMenuOpen && isMobile) {
            openMobileMenu();
        }
        // Left swipe - close mobile menu
        else if (deltaX < 0 && mobileMenuOpen) {
            closeMobileMenu();
        }
        // Left swipe - close mobile filters
        else if (deltaX < 0 && mobileFiltersOpen) {
            closeMobileFilters();
        }
    }
}

// Handle viewport resize for mobile keyboards
function handleViewportResize() {
    // Adjust layout when virtual keyboard appears/disappears
    const viewport = window.visualViewport;
    if (viewport) {
        document.documentElement.style.setProperty('--vh', `${viewport.height * 0.01}px`);
    }
}

// Update mobile state based on screen size
function updateMobileState() {
    const newIsMobile = window.innerWidth < 768;
    
    if (newIsMobile !== isMobile) {
        isMobile = newIsMobile;
        
        // Close mobile menus when switching to desktop
        if (!isMobile) {
            closeMobileMenu();
            closeMobileFilters();
        }
    }
}

// Handle window resize
function handleResize() {
    updateMobileState();
    
    // Update viewport height for mobile
    if (isMobile) {
        const vh = window.innerHeight * 0.01;
        document.documentElement.style.setProperty('--vh', `${vh}px`);
    }
}

// Page Navigation
function showPage(pageId) {
    // Hide all pages with animation
    pages.forEach(page => {
        page.classList.remove('active');
    });

    // Show target page with animation
    setTimeout(() => {
        const targetPage = document.getElementById(pageId);
        if (targetPage) {
            targetPage.classList.add('active');
            currentPage = pageId;
            
            // Scroll to top on page change
            window.scrollTo(0, 0);
            
            // Trigger page-specific animations
            if (pageId === 'profile') {
                setTimeout(animateSkills, 300);
            }
            
            // Close mobile menus on page change
            if (mobileMenuOpen) {
                closeMobileMenu();
            }
            if (mobileFiltersOpen) {
                closeMobileFilters();
            }
        }
    }, 150);
}

function updateActiveNavLink(activeLink) {
    navLinks.forEach(link => link.classList.remove('active'));
    if (activeLink && activeLink.classList.contains('nav-link')) {
        activeLink.classList.add('active');
    }
}

// Theme System
function toggleTheme() {
    currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-color-scheme', currentTheme);
    updateThemeIcon();
    
    // Add smooth transition effect
    document.body.style.transition = 'all 0.3s ease';
    setTimeout(() => {
        document.body.style.transition = '';
    }, 300);
    
    // Provide haptic feedback on mobile
    if (isMobile && navigator.vibrate) {
        navigator.vibrate(50);
    }
}

function updateThemeIcon() {
    themeToggle.textContent = currentTheme === 'dark' ? '☀️' : '🌙';
}

// Particle System
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    if (!particlesContainer) return;
    
    // Reduce particles on mobile for performance
    const particleCount = isMobile ? 25 : 50;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.cssText = `
            position: absolute;
            width: ${Math.random() * 4 + 1}px;
            height: ${Math.random() * 4 + 1}px;
            background: rgba(99, 102, 241, ${Math.random() * 0.5 + 0.2});
            border-radius: 50%;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation: particleFloat ${Math.random() * 10 + 10}s linear infinite;
            animation-delay: ${Math.random() * 10}s;
            pointer-events: none;
        `;
        particlesContainer.appendChild(particle);
    }

    // Add particle animation CSS
    const style = document.createElement('style');
    style.textContent = `
        @keyframes particleFloat {
            0% {
                transform: translateY(0px) translateX(0px) scale(1);
                opacity: 0;
            }
            10% {
                opacity: 1;
            }
            90% {
                opacity: 1;
            }
            100% {
                transform: translateY(-100vh) translateX(${Math.random() * 200 - 100}px) scale(0);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
}

// Animated Counters
function animateCounters() {
    const counters = document.querySelectorAll('[data-count]');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-count'));
                animateCounter(counter, target);
                observer.unobserve(counter);
            }
        });
    }, {
        threshold: 0.5,
        rootMargin: '0px 0px -100px 0px'
    });

    counters.forEach(counter => observer.observe(counter));
}

function animateCounter(element, target) {
    let current = 0;
    const increment = target / 100;
    const duration = isMobile ? 1500 : 2000; // Faster on mobile
    const stepTime = duration / 100;

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current).toLocaleString();
    }, stepTime);
}

// Problems System
function renderProblems() {
    if (!problemsGrid) return;

    problemsGrid.innerHTML = '';
    
    filteredProblems.forEach((problem, index) => {
        const problemCard = createProblemCard(problem, index);
        problemsGrid.appendChild(problemCard);
    });

    // Animate cards
    animateProblemCards();
}

function createProblemCard(problem, index) {
    const card = document.createElement('div');
    card.className = 'problem-card glass-card';
    card.setAttribute('data-problem-id', problem.id);
    card.style.animationDelay = `${index * 0.1}s`;

    const successRate = Math.round((problem.solvedCount / problem.submissions) * 100);

    card.innerHTML = `
        <div class="problem-card-header">
            <div>
                <h3 class="problem-card-title">${problem.title}</h3>
                <span class="difficulty-badge difficulty-${problem.difficulty}">${problem.difficulty}</span>
            </div>
        </div>
        <div class="problem-tags">
            ${problem.tags.map(tag => `<span class="problem-tag">${tag}</span>`).join('')}
        </div>
        <div class="problem-stats">
            <span>👥 ${problem.submissions}</span>
            <span>✅ ${problem.solvedCount}</span>
            <span>📊 ${successRate}%</span>
        </div>
    `;

    // Add touch feedback
    card.addEventListener('touchstart', () => {
        card.style.transform = 'scale(0.98)';
    });
    
    card.addEventListener('touchend', () => {
        card.style.transform = '';
    });

    return card;
}

function animateProblemCards() {
    const cards = document.querySelectorAll('.problem-card');
    const animationDelay = isMobile ? 50 : 100; // Faster on mobile
    
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            card.style.transition = 'all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * animationDelay);
    });
}

function searchProblems() {
    const query = searchInput.value.toLowerCase();
    filteredProblems = appData.problems.filter(problem =>
        problem.title.toLowerCase().includes(query) ||
        problem.tags.some(tag => tag.toLowerCase().includes(query))
    );
    renderProblems();
    
    // Provide haptic feedback on mobile
    if (isMobile && navigator.vibrate && query.length > 0) {
        navigator.vibrate(25);
    }
}

function handleFilterClick(tag) {
    // Provide haptic feedback on mobile
    if (isMobile && navigator.vibrate) {
        navigator.vibrate(25);
    }
    
    // Update active state
    if (tag.getAttribute('data-filter') === 'all') {
        filterTags.forEach(t => t.classList.remove('active'));
        tag.classList.add('active');
        filteredProblems = appData.problems;
    } else {
        const filter = tag.getAttribute('data-filter');
        
        if (tag.classList.contains('active')) {
            tag.classList.remove('active');
        } else {
            tag.classList.add('active');
        }

        // Apply filters
        const activeFilters = Array.from(filterTags)
            .filter(t => t.classList.contains('active') && t.getAttribute('data-filter') !== 'all')
            .map(t => t.getAttribute('data-filter'));

        if (activeFilters.length === 0) {
            filteredProblems = appData.problems;
        } else {
            filteredProblems = appData.problems.filter(problem =>
                activeFilters.some(filter =>
                    problem.difficulty === filter || problem.tags.includes(filter)
                )
            );
        }
    }
    
    renderProblems();
    
    // Close mobile filters after selection on mobile
    if (isMobile && mobileFiltersOpen) {
        setTimeout(closeMobileFilters, 300);
    }
}

function openProblem(problemId) {
    currentProblem = appData.problems.find(p => p.id === problemId);
    if (!currentProblem) return;

    renderProblemDetail();
    showPage('problem-detail');
    
    // Provide haptic feedback on mobile
    if (isMobile && navigator.vibrate) {
        navigator.vibrate(50);
    }
}

function renderProblemDetail() {
    if (!currentProblem) return;

    // Update problem details
    document.getElementById('problemTitle').textContent = currentProblem.title;
    document.getElementById('problemDifficulty').textContent = currentProblem.difficulty;
    document.getElementById('problemDifficulty').className = `difficulty-badge difficulty-${currentProblem.difficulty}`;
    document.getElementById('problemSubmissions').textContent = currentProblem.submissions.toLocaleString();
    document.getElementById('problemSolved').textContent = currentProblem.solvedCount.toLocaleString();
    document.getElementById('problemDescription').innerHTML = `<p>${currentProblem.description}</p>`;

    // Render examples
    const examplesContainer = document.getElementById('problemExamples');
    examplesContainer.innerHTML = `
        <h3>Examples</h3>
        ${currentProblem.examples.map((example, index) => `
            <div class="example">
                <h4>Example ${index + 1}:</h4>
                <div class="example-content">
                    <div><strong>Input:</strong> ${example.input}</div>
                    <div><strong>Output:</strong> ${example.output}</div>
                    ${example.explanation ? `<div><strong>Explanation:</strong> ${example.explanation}</div>` : ''}
                </div>
            </div>
        `).join('')}
        
        <h3>Constraints</h3>
        <ul>
            ${currentProblem.constraints.map(constraint => `<li>${constraint}</li>`).join('')}
        </ul>
    `;
}

// Code Editor
function runCode() {
    const runBtn = document.getElementById('runCode');
    const btnText = runBtn.querySelector('.btn-text');
    const btnLoader = runBtn.querySelector('.btn-loader');
    
    // Show loading state
    btnText.style.opacity = '0';
    btnLoader.classList.remove('hidden');
    runBtn.disabled = true;
    
    // Provide haptic feedback on mobile
    if (isMobile && navigator.vibrate) {
        navigator.vibrate(50);
    }

    // Simulate code execution
    setTimeout(() => {
        showCodeResults();
        
        // Reset button state
        btnText.style.opacity = '1';
        btnLoader.classList.add('hidden');
        runBtn.disabled = false;
        
        // Provide success haptic feedback
        if (isMobile && navigator.vibrate) {
            navigator.vibrate([25, 50, 25]);
        }
    }, isMobile ? 1500 : 2000); // Faster on mobile
}

function showCodeResults() {
    const resultsContent = document.getElementById('resultsContent');
    const results = [
        { status: 'Accepted', runtime: '68ms', memory: '15.2MB' },
        { status: 'Wrong Answer', runtime: '52ms', memory: '16.1MB' },
        { status: 'Time Limit Exceeded', runtime: 'TLE', memory: 'N/A' }
    ];
    
    const randomResult = results[Math.floor(Math.random() * results.length)];
    
    resultsContent.innerHTML = `
        <div class="result-item ${randomResult.status.toLowerCase().replace(/\s+/g, '-')}">
            <div class="result-status">${randomResult.status}</div>
            <div class="result-details">
                <span>Runtime: ${randomResult.runtime}</span>
                <span>Memory: ${randomResult.memory}</span>
            </div>
        </div>
    `;

    // Animate result
    const resultItem = resultsContent.querySelector('.result-item');
    resultItem.style.opacity = '0';
    resultItem.style.transform = 'translateY(20px)';
    
    setTimeout(() => {
        resultItem.style.transition = 'all 0.5s ease';
        resultItem.style.opacity = '1';
        resultItem.style.transform = 'translateY(0)';
    }, 100);
}

function resetCode() {
    const codeEditor = document.querySelector('#codeEditor textarea');
    codeEditor.value = '';
    
    const resultsContent = document.getElementById('resultsContent');
    resultsContent.innerHTML = '<p>Run your code to see results here</p>';
    
    // Provide haptic feedback on mobile
    if (isMobile && navigator.vibrate) {
        navigator.vibrate(25);
    }
}

// Profile System
function renderProfile() {
    renderBadges();
    renderSkills();
    renderSubmissions();
}

function renderBadges() {
    const badgesGrid = document.getElementById('badgesGrid');
    if (!badgesGrid) return;

    badgesGrid.innerHTML = appData.userProfile.badges.map(badge => `
        <div class="badge-item glass-card">
            <span class="badge-icon">${badge.icon}</span>
            <h4>${badge.name}</h4>
            <p>Earned: ${new Date(badge.earned).toLocaleDateString()}</p>
        </div>
    `).join('');
}

function renderSkills() {
    const skillsList = document.getElementById('skillsList');
    if (!skillsList) return;

    skillsList.innerHTML = Object.entries(appData.userProfile.skillsProgress).map(([skill, progress]) => `
        <div class="skill-item">
            <div class="skill-header">
                <span class="skill-name">${skill}</span>
                <span class="skill-percentage">${progress}%</span>
            </div>
            <div class="skill-progress-bar">
                <div class="skill-progress-fill" data-progress="${progress}"></div>
            </div>
        </div>
    `).join('');
}

function animateSkills() {
    const progressBars = document.querySelectorAll('.skill-progress-fill');
    const animationDelay = isMobile ? 100 : 200;
    
    progressBars.forEach((bar, index) => {
        const progress = bar.getAttribute('data-progress');
        
        setTimeout(() => {
            bar.style.width = `${progress}%`;
        }, index * animationDelay);
    });
}

function renderSubmissions() {
    const submissionsList = document.getElementById('submissionsList');
    if (!submissionsList) return;

    submissionsList.innerHTML = appData.userProfile.recentSubmissions.map(submission => `
        <div class="submission-item">
            <div class="submission-header">
                <h4>${submission.problemTitle}</h4>
                <span class="submission-status status-${submission.status.toLowerCase().replace(/\s+/g, '-')}">${submission.status}</span>
            </div>
            <div class="submission-details">
                <span>Language: ${submission.language}</span>
                <span>Runtime: ${submission.runtime}</span>
                <span>Memory: ${submission.memory}</span>
            </div>
            <div class="submission-time">
                ${formatTimeAgo(new Date(submission.timestamp))}
            </div>
        </div>
    `).join('');
}

// Contest System
function renderContest() {
    renderContestProblems();
    renderLeaderboard();
}

function renderContestProblems() {
    const contestProblems = document.getElementById('contestProblems');
    if (!contestProblems) return;

    contestProblems.innerHTML = appData.contest.problems.map(problem => `
        <div class="contest-problem-item">
            <div class="problem-info">
                <h4>${problem.title}</h4>
                <span class="difficulty-badge difficulty-${problem.difficulty}">${problem.difficulty}</span>
            </div>
            <div class="problem-stats">
                <span>✅ ${problem.solved}</span>
            </div>
        </div>
    `).join('');
}

function renderLeaderboard() {
    const leaderboardList = document.getElementById('leaderboardList');
    if (!leaderboardList) return;

    leaderboardList.innerHTML = appData.contest.leaderboard.map(entry => `
        <div class="leaderboard-item">
            <div class="rank-badge">${entry.rank}</div>
            <div class="user-info">
                <div class="username">${entry.username}</div>
                <div class="user-stats">
                    <span>Score: ${entry.score}</span>
                    <span>Solved: ${entry.solved}/3</span>
                    <span>Time: ${entry.time}</span>
                </div>
            </div>
            <div class="country-flag">${getCountryFlag(entry.country)}</div>
        </div>
    `).join('');
}

function startContestTimer() {
    const hoursElement = document.getElementById('hours');
    const minutesElement = document.getElementById('minutes');
    const secondsElement = document.getElementById('seconds');

    if (!hoursElement || !minutesElement || !secondsElement) return;

    function updateTimer() {
        const now = new Date();
        const timeLeft = contestEndTime - now;

        if (timeLeft <= 0) {
            hoursElement.textContent = '00';
            minutesElement.textContent = '00';
            secondsElement.textContent = '00';
            return;
        }

        const hours = Math.floor(timeLeft / (1000 * 60 * 60));
        const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);

        hoursElement.textContent = hours.toString().padStart(2, '0');
        minutesElement.textContent = minutes.toString().padStart(2, '0');
        secondsElement.textContent = seconds.toString().padStart(2, '0');

        // Add pulse animation on seconds change
        if (seconds !== parseInt(secondsElement.getAttribute('data-last-second'))) {
            if (!isMobile || !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
                secondsElement.style.animation = 'none';
                setTimeout(() => {
                    secondsElement.style.animation = 'pulse 0.5s ease';
                }, 10);
            }
            secondsElement.setAttribute('data-last-second', seconds);
        }
    }

    updateTimer();
    setInterval(updateTimer, 1000);
}

// Utility Functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

function formatTimeAgo(date) {
    const now = new Date();
    const diff = now - date;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (days > 0) return `${days} day${days > 1 ? 's' : ''} ago`;
    if (hours > 0) return `${hours} hour${hours > 1 ? 's' : ''} ago`;
    if (minutes > 0) return `${minutes} minute${minutes > 1 ? 's' : ''} ago`;
    return 'Just now';
}

function getCountryFlag(countryCode) {
    const flags = {
        'IN': '🇮🇳',
        'US': '🇺🇸',
        'CN': '🇨🇳',
        'DE': '🇩🇪',
        'BR': '🇧🇷',
        'JP': '🇯🇵',
        'UK': '🇬🇧',
        'CA': '🇨🇦'
    };
    return flags[countryCode] || '🌍';
}

// Performance Optimizations for Mobile
function optimizeForMobile() {
    if (isMobile) {
        // Reduce animation complexity
        document.body.classList.add('mobile-optimized');
        
        // Disable expensive animations on low-end devices
        if (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2) {
            document.body.classList.add('low-performance');
        }
        
        // Optimize scroll performance
        const scrollElements = document.querySelectorAll('.glass-card');
        scrollElements.forEach(el => {
            el.style.willChange = 'transform';
        });
    }
}

// Initialize mobile optimizations
document.addEventListener('DOMContentLoaded', optimizeForMobile);

// Expose functions to global scope for HTML onclick handlers
window.showPage = showPage;