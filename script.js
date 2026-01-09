// ============================================
// BREAST CANCER AWARENESS WEBSITE - JAVASCRIPT
// ============================================

// === INITIALIZATION ===
document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    initializeTestimonials();
    initializeStories();
    initializeAccordions();
    initializeAnimations();
    highlightActivePage();
    initializeSmoothScroll();
});

// === MOBILE NAVIGATION ===
function initializeNavigation() {
    const mobileToggle = document.getElementById('mobileToggle');
    const navLinks = document.getElementById('navLinks');
    
    if (mobileToggle && navLinks) {
        mobileToggle.addEventListener('click', function() {
            navLinks.classList.toggle('mobile-menu');
            
            // Toggle icon
            const icon = this.querySelector('i');
            if (icon) {
                if (icon.classList.contains('fa-bars')) {
                    icon.classList.remove('fa-bars');
                    icon.classList.add('fa-times');
                } else {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            }
        });
        
        // Close menu when clicking on a link
        const links = navLinks.querySelectorAll('a');
        links.forEach(link => {
            link.addEventListener('click', function() {
                if (window.innerWidth < 768) {
                    navLinks.classList.remove('mobile-menu');
                    const icon = mobileToggle.querySelector('i');
                    if (icon) {
                        icon.classList.remove('fa-times');
                        icon.classList.add('fa-bars');
                    }
                }
            });
        });
    }
}

// === HIGHLIGHT ACTIVE PAGE ===
function highlightActivePage() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-links a');
    
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

// === SMOOTH SCROLL ===
function initializeSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href.length > 1) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    const offsetTop = target.offsetTop - 80; // Account for fixed navbar
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
}

// === TESTIMONIALS SYSTEM (Index Page) ===
function initializeTestimonials() {
    const form = document.getElementById('testimonialForm');
    const grid = document.getElementById('testimonialGrid');
    
    if (!form || !grid) return;
    
    // Load existing testimonials
    loadTestimonials();
    
    // Handle form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = {
            name: document.getElementById('name').value,
            age: document.getElementById('age').value,
            title: document.getElementById('title').value,
            testimonial: document.getElementById('testimonial').value,
            timestamp: new Date().toISOString()
        };
        
        // Save to localStorage
        saveTestimonial(formData);
        
        // Reload testimonials
        loadTestimonials();
        
        // Reset form
        form.reset();
        
        // Show success message
        alert('Thank you for sharing your story! Your testimonial has been added.');
        
        // Scroll to testimonials
        grid.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
}

function saveTestimonial(data) {
    let testimonials = JSON.parse(localStorage.getItem('testimonials') || '[]');
    testimonials.unshift(data); // Add to beginning
    
    // Keep only last 50 testimonials
    if (testimonials.length > 50) {
        testimonials = testimonials.slice(0, 50);
    }
    
    localStorage.setItem('testimonials', JSON.stringify(testimonials));
}

function loadTestimonials() {
    const grid = document.getElementById('testimonialGrid');
    if (!grid) return;
    
    let testimonials = JSON.parse(localStorage.getItem('testimonials') || '[]');
    
    // Add default testimonials if none exist
    if (testimonials.length === 0) {
        testimonials = [
            {
                name: "Sarah Johnson",
                age: "42",
                title: "5-Year Survivor",
                testimonial: "Early detection saved my life. I'm forever grateful for the screening program that caught my cancer at stage 1.",
                timestamp: new Date().toISOString()
            },
            {
                name: "Maria Garcia",
                age: "38",
                title: "Survivor & Advocate",
                testimonial: "Knowledge is power. Learning about self-examination helped me detect changes early and take action immediately.",
                timestamp: new Date().toISOString()
            },
            {
                name: "Dr. Emily Chen",
                age: "",
                title: "Oncology Nurse",
                testimonial: "Every day I see the impact of awareness and early detection. These tools save lives, and education is our strongest weapon.",
                timestamp: new Date().toISOString()
            }
        ];
        localStorage.setItem('testimonials', JSON.stringify(testimonials));
    }
    
    // Clear grid
    grid.innerHTML = '';
    
    // Display testimonials
    testimonials.forEach(testimonial => {
        const card = createTestimonialCard(testimonial);
        grid.appendChild(card);
    });
}

function createTestimonialCard(data) {
    const card = document.createElement('div');
    card.className = 'testimonial-card';
    card.style.animation = 'fadeIn 0.5s ease-in';
    
    const ageText = data.age ? `, ${data.age}` : '';
    
    card.innerHTML = `
        <div class="testimonial-header">
            <div class="testimonial-name">${escapeHtml(data.name)}${ageText}</div>
            <div class="testimonial-meta">${escapeHtml(data.title)}</div>
        </div>
        <p class="testimonial-text">"${escapeHtml(data.testimonial)}"</p>
    `;
    
    return card;
}

// === STORIES SYSTEM (Stories Page) ===
function initializeStories() {
    const form = document.getElementById('storyForm');
    const grid = document.getElementById('storiesGrid');
    const message = document.getElementById('formMessage');
    const noStoriesMsg = document.getElementById('noStoriesMessage');
    
    if (!form || !grid) return;
    
    // Load existing stories
    loadStories();
    
    // Handle form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const storyText = document.getElementById('storyText').value;
        
        // Validate minimum length
        if (storyText.length < 50) {
            showMessage('Please write at least 50 characters for your story.', 'error');
            return;
        }
        
        const formData = {
            name: document.getElementById('storyName').value,
            age: document.getElementById('storyAge').value,
            title: document.getElementById('storyTitle').value,
            story: storyText,
            timestamp: new Date().toISOString()
        };
        
        // Save to localStorage
        saveStory(formData);
        
        // Reload stories
        loadStories();
        
        // Reset form
        form.reset();
        
        // Show success message
        showMessage('Thank you for sharing your story! It has been added to our community stories.', 'success');
        
        // Scroll to stories grid
        setTimeout(() => {
            grid.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 500);
    });
}

function saveStory(data) {
    let stories = JSON.parse(localStorage.getItem('stories') || '[]');
    stories.unshift(data); // Add to beginning
    
    // Keep only last 100 stories
    if (stories.length > 100) {
        stories = stories.slice(0, 100);
    }
    
    localStorage.setItem('stories', JSON.stringify(stories));
}

function loadStories() {
    const grid = document.getElementById('storiesGrid');
    const noStoriesMsg = document.getElementById('noStoriesMessage');
    
    if (!grid) return;
    
    let stories = JSON.parse(localStorage.getItem('stories') || '[]');
    
    // Add default stories if none exist
    if (stories.length === 0) {
        stories = [
            {
                name: "Jennifer",
                age: "45",
                title: "3-Year Survivor",
                story: "When I was diagnosed, I felt my world crumbling. But with the support of my family, amazing doctors, and fellow survivors, I found strength I never knew I had. Today, I celebrate every moment and encourage all women to prioritize their health. Early detection saved my life.",
                timestamp: new Date().toISOString()
            },
            {
                name: "Michael",
                age: "52",
                title: "Supporting My Wife",
                story: "Watching my wife battle breast cancer was the hardest thing I've ever experienced. I learned that being present, listening without trying to fix everything, and taking care of the little things mattered most. To all caregivers: your love and support make a real difference.",
                timestamp: new Date().toISOString()
            },
            {
                name: "Aisha",
                age: "38",
                title: "Fighting Strong",
                story: "I'm currently in treatment, and while some days are harder than others, I'm surrounded by an incredible support system. My advice to anyone newly diagnosed: take it one day at a time, ask for help when you need it, and never lose hope. We are warriors.",
                timestamp: new Date().toISOString()
            }
        ];
        localStorage.setItem('stories', JSON.stringify(stories));
    }
    
    // Clear grid
    grid.innerHTML = '';
    
    if (stories.length === 0) {
        if (noStoriesMsg) noStoriesMsg.style.display = 'flex';
        return;
    }
    
    if (noStoriesMsg) noStoriesMsg.style.display = 'none';
    
    // Display stories
    stories.forEach(story => {
        const card = createStoryCard(story);
        grid.appendChild(card);
    });
}

function createStoryCard(data) {
    const card = document.createElement('div');
    card.className = 'story-card fade-in';
    
    const ageText = data.age ? `, ${data.age}` : '';
    const date = new Date(data.timestamp).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    
    card.innerHTML = `
        <div class="story-header">
            <div class="story-avatar">
                <i class="fas fa-user"></i>
            </div>
            <div class="story-meta">
                <h3 class="story-name">${escapeHtml(data.name)}${ageText}</h3>
                <p class="story-title">${escapeHtml(data.title)}</p>
                <p class="story-date">${date}</p>
            </div>
        </div>
        <div class="story-content">
            <p>${escapeHtml(data.story)}</p>
        </div>
        <div class="story-footer">
            <button class="story-support-btn" onclick="alert('Thank you for your support!')">
                <i class="fas fa-heart"></i> Send Support
            </button>
        </div>
    `;
    
    return card;
}

function showMessage(text, type) {
    const message = document.getElementById('formMessage');
    if (!message) return;
    
    message.textContent = text;
    message.className = `form-message ${type}`;
    message.style.display = 'block';
    
    // Auto-hide after 5 seconds
    setTimeout(() => {
        message.style.display = 'none';
    }, 5000);
}

// === ACCORDION FUNCTIONALITY ===
function initializeAccordions() {
    const accordionHeaders = document.querySelectorAll('.accordion-header');
    
    accordionHeaders.forEach(header => {
        header.addEventListener('click', function() {
            const item = this.parentElement;
            const content = item.querySelector('.accordion-content');
            const icon = this.querySelector('.accordion-icon');
            
            // Toggle active state
            item.classList.toggle('active');
            
            // Toggle content
            if (item.classList.contains('active')) {
                content.style.maxHeight = content.scrollHeight + 'px';
                if (icon) icon.style.transform = 'rotate(180deg)';
            } else {
                content.style.maxHeight = '0';
                if (icon) icon.style.transform = 'rotate(0deg)';
            }
        });
    });
}

// === SCROLL ANIMATIONS ===
function initializeAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe elements with animation classes
    const animatedElements = document.querySelectorAll(
        '.fade-in, .fade-in-up, .slide-in-left, .slide-in-right, .info-card, .treatment-card, .symptom-card'
    );
    
    animatedElements.forEach(el => {
        observer.observe(el);
    });
}

// === UTILITY FUNCTIONS ===
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// === CARD CLICK HANDLERS ===
// Add click handlers for clickable cards
document.addEventListener('click', function(e) {
    const card = e.target.closest('.clickable');
    if (card && card.onclick) {
        return; // Let inline onclick handle it
    }
});

// === SCROLL TO TOP ===
let scrollToTopBtn;

window.addEventListener('scroll', function() {
    if (!scrollToTopBtn) {
        scrollToTopBtn = document.getElementById('scrollToTop');
    }
    
    if (scrollToTopBtn) {
        if (window.pageYOffset > 300) {
            scrollToTopBtn.classList.add('visible');
        } else {
            scrollToTopBtn.classList.remove('visible');
        }
    }
});

// === FORM VALIDATION ===
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// === CLEAR DATA FUNCTIONS (for development/testing) ===
function clearTestimonials() {
    if (confirm('Are you sure you want to clear all testimonials?')) {
        localStorage.removeItem('testimonials');
        loadTestimonials();
        alert('Testimonials cleared!');
    }
}

function clearStories() {
    if (confirm('Are you sure you want to clear all stories?')) {
        localStorage.removeItem('stories');
        loadStories();
        alert('Stories cleared!');
    }
}

// === EXPORT FOR CONSOLE ACCESS ===
window.breastCancerAwareness = {
    clearTestimonials,
    clearStories,
    loadTestimonials,
    loadStories
};

// === PRINT FUNCTIONALITY ===
function printPage() {
    window.print();
}

// === SHARE FUNCTIONALITY ===
function shareContent(title, text, url) {
    if (navigator.share) {
        navigator.share({
            title: title,
            text: text,
            url: url
        }).catch(err => console.log('Error sharing:', err));
    } else {
        // Fallback: copy to clipboard
        const fullUrl = window.location.origin + url;
        navigator.clipboard.writeText(fullUrl).then(() => {
            alert('Link copied to clipboard!');
        });
    }
}

// === PAGE-SPECIFIC INITIALIZATIONS ===

// Index page specific
if (document.getElementById('testimonialForm')) {
    console.log('Testimonials system initialized');
}

// Stories page specific
if (document.getElementById('storyForm')) {
    console.log('Stories system initialized');
}

// === ACCESSIBILITY IMPROVEMENTS ===
// Skip to main content
const skipLink = document.createElement('a');
skipLink.href = '#main-content';
skipLink.className = 'skip-link';
skipLink.textContent = 'Skip to main content';
document.body.insertBefore(skipLink, document.body.firstChild);

// === KEYBOARD NAVIGATION ===
document.addEventListener('keydown', function(e) {
    // Close mobile menu on Escape
    if (e.key === 'Escape') {
        const navLinks = document.getElementById('navLinks');
        const mobileToggle = document.getElementById('mobileToggle');
        
        if (navLinks && navLinks.classList.contains('mobile-menu')) {
            navLinks.classList.remove('mobile-menu');
            const icon = mobileToggle.querySelector('i');
            if (icon) {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        }
    }
});

// === PERFORMANCE MONITORING ===
window.addEventListener('load', function() {
    // Log page load time for performance monitoring
    const loadTime = window.performance.timing.domContentLoadedEventEnd - window.performance.timing.navigationStart;
    console.log(`Page loaded in ${loadTime}ms`);
});

// === ERROR HANDLING ===
window.addEventListener('error', function(e) {
    console.error('JavaScript error:', e.error);
});

// === SERVICE WORKER (for offline support - optional) ===
if ('serviceWorker' in navigator) {
    // Uncomment to enable service worker
    // navigator.serviceWorker.register('/sw.js').then(function(registration) {
    //     console.log('Service Worker registered:', registration);
    // }).catch(function(error) {
    //     console.log('Service Worker registration failed:', error);
    // });
}

console.log('Breast Cancer Awareness Website - JavaScript Loaded Successfully');
console.log('Access utility functions via: window.breastCancerAwareness');