// JavaScript untuk TechDev Academy - Advanced Features
// Modern web development platform dengan fitur canggih

// ===== MAIN APPLICATION CLASS =====
class TechDevAcademy {
    constructor() {
        this.user = null;
        this.currentTheme = 'dark';
        this.playgroundState = new PlaygroundState();
        this.notificationManager = new NotificationManager();
        this.progressTracker = new ProgressTracker();
        this.codeSnippetManager = new CodeSnippetManager();
        this.projectManager = new ProjectManager();
        
        this.init();
    }

    async init() {
        try {
            // Initialize loading screen
            this.showLoadingScreen();
            
            // Load user data
            await this.loadUserData();
            
            // Initialize theme
            this.initializeTheme();
            
            // Setup event listeners
            this.setupEventListeners();
            
            // Initialize playground
            this.initializePlayground();
            
            // Load initial data
            await this.loadInitialData();
            
            // Hide loading screen
            this.hideLoadingScreen();
            
            console.log('🚀 TechDev Academy initialized successfully!');
            
        } catch (error) {
            console.error('❌ Failed to initialize TechDev Academy:', error);
            this.showError('Failed to initialize application. Please refresh the page.');
        }
    }

    // ===== USER MANAGEMENT =====
    async loadUserData() {
        try {
            const savedUser = localStorage.getItem('techdev_user');
            if (savedUser) {
                this.user = JSON.parse(savedUser);
            } else {
                // Create demo user
                this.user = this.createDemoUser();
                this.saveUserData();
            }
        } catch (error) {
            console.error('Error loading user data:', error);
            this.user = this.createDemoUser();
        }
    }

    createDemoUser() {
        return {
            id: 1,
            name: 'TechDev Student',
            email: 'student@techdev.academy',
            role: 'student',
            progress: {
                completedCourses: [1, 2],
                currentCourse: 3,
                totalHours: 45,
                achievements: [
                    {
                        id: 'first-course',
                        title: 'First Steps',
                        description: 'Completed your first course!',
                        icon: '🎓',
                        unlockedAt: new Date(),
                        category: 'learning'
                    }
                ],
                streak: 7
            },
            preferences: {
                theme: 'dark',
                language: 'id',
                notifications: {
                    email: true,
                    push: true,
                    discord: false,
                    achievements: true
                },
                codeEditor: {
                    theme: 'monokai',
                    fontSize: 14,
                    tabSize: 2,
                    autoComplete: true,
                    syntaxHighlighting: true
                }
            }
        };
    }

    saveUserData() {
        if (this.user) {
            localStorage.setItem('techdev_user', JSON.stringify(this.user));
        }
    }

    // ===== THEME MANAGEMENT =====
    initializeTheme() {
        const savedTheme = localStorage.getItem('techdev_theme');
        if (savedTheme && ['dark', 'light', 'auto'].includes(savedTheme)) {
            this.currentTheme = savedTheme;
        }
        
        this.applyTheme();
        this.updateThemeToggle();
    }

    applyTheme() {
        const body = document.body;
        const themeToggle = document.getElementById('theme-toggle');
        const mobileThemeToggle = document.getElementById('mobile-theme-toggle');
        
        if (this.currentTheme === 'dark') {
            body.classList.add('dark');
            body.classList.remove('light');
        } else {
            body.classList.add('light');
            body.classList.remove('dark');
        }
        
        // Update toggle icons
        if (themeToggle) {
            const icon = themeToggle.querySelector('i');
            if (icon) {
                icon.className = this.currentTheme === 'dark' ? 'fas fa-sun text-yellow-400' : 'fas fa-moon text-tech-blue';
            }
        }
        
        if (mobileThemeToggle) {
            const icon = mobileThemeToggle.querySelector('i');
            const text = mobileThemeToggle.querySelector('span');
            if (icon) {
                icon.className = this.currentTheme === 'dark' ? 'fas fa-sun text-yellow-400' : 'fas fa-moon text-tech-blue';
            }
            if (text) {
                text.textContent = this.currentTheme === 'dark' ? 'Light Mode' : 'Dark Mode';
            }
        }
    }

    toggleTheme() {
        this.currentTheme = this.currentTheme === 'dark' ? 'light' : 'dark';
        localStorage.setItem('techdev_theme', this.currentTheme);
        this.applyTheme();
    }

    updateThemeToggle() {
        const themeToggle = document.getElementById('theme-toggle');
        const mobileThemeToggle = document.getElementById('mobile-theme-toggle');
        
        if (themeToggle) {
            themeToggle.addEventListener('click', () => this.toggleTheme());
        }
        
        if (mobileThemeToggle) {
            mobileThemeToggle.addEventListener('click', () => this.toggleTheme());
        }
    }

    // ===== NAVIGATION =====
    setupEventListeners() {
        // Mobile menu
        this.setupMobileMenu();
        
        // Navigation links
        this.setupNavigation();
        
        // Scroll spy
        this.setupScrollSpy();
        
        // Smooth scrolling
        this.setupSmoothScrolling();
        
        // Playground controls
        this.setupPlaygroundControls();
        
        // Course interactions
        this.setupCourseInteractions();
        
        // Project interactions
        this.setupProjectInteractions();
        
        // Advanced interactions
        this.setupAdvancedInteractions();
    }

    setupMobileMenu() {
        const mobileMenuBtn = document.getElementById('mobile-menu-btn');
        const mobileMenu = document.getElementById('mobile-menu');
        
        if (mobileMenuBtn && mobileMenu) {
            mobileMenuBtn.addEventListener('click', () => {
                mobileMenu.classList.toggle('hidden');
                const icon = mobileMenuBtn.querySelector('i');
                if (icon) {
                    icon.className = mobileMenu.classList.contains('hidden') ? 'fas fa-bars text-tech-blue' : 'fas fa-times text-tech-blue';
                }
            });
        }
    }

    setupNavigation() {
        const navLinks = document.querySelectorAll('.nav-link');
        
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const href = link.getAttribute('href');
                if (href && href.startsWith('#')) {
                    const targetId = href.substring(1);
                    this.scrollToSection(targetId);
                }
            });
        });
    }

    setupScrollSpy() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-link');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const sectionId = entry.target.id;
                    this.updateActiveNavLink(sectionId, navLinks);
                }
            });
        }, {
            root: null,
            rootMargin: '-100px 0px -50% 0px',
            threshold: 0
        });
        
        sections.forEach(section => {
            observer.observe(section);
        });
    }

    updateActiveNavLink(sectionId, navLinks) {
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${sectionId}`) {
                link.classList.add('active');
            }
        });
    }

    setupSmoothScrolling() {
        // Smooth scrolling is handled by CSS scroll-behavior
    }

    scrollToSection(sectionId) {
        const targetElement = document.getElementById(sectionId);
        if (targetElement) {
            const headerHeight = 80;
            const targetPosition = targetElement.offsetTop - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    }

    // ===== PLAYGROUND MANAGEMENT =====
    initializePlayground() {
        this.playgroundState.initialize();
    }

    setupPlaygroundControls() {
        const runBtn = document.getElementById('run-code');
        const clearBtn = document.getElementById('clear-code');
        const saveBtn = document.getElementById('save-code');
        
        if (runBtn) {
            runBtn.addEventListener('click', () => this.playgroundState.runCode());
        }
        
        if (clearBtn) {
            clearBtn.addEventListener('click', () => this.playgroundState.clearCode());
        }
        
        if (saveBtn) {
            saveBtn.addEventListener('click', () => this.saveCodeSnippet());
        }
    }

    async saveCodeSnippet() {
        try {
            const snippet = this.playgroundState.createSnippet();
            await this.codeSnippetManager.saveSnippet(snippet);
            this.notificationManager.showNotification('Code snippet saved successfully!', 'success');
        } catch (error) {
            console.error('Error saving code snippet:', error);
            this.notificationManager.showNotification('Failed to save code snippet', 'error');
        }
    }

    // ===== COURSE INTERACTIONS =====
    setupCourseInteractions() {
        const courseCards = document.querySelectorAll('.course-card');
        
        courseCards.forEach(card => {
            // Add hover effects
            card.addEventListener('mouseenter', () => {
                this.addHoverEffect(card);
            });
            
            card.addEventListener('mouseleave', () => {
                this.removeHoverEffect(card);
            });
            
            // Course start button
            const startBtn = card.querySelector('button');
            if (startBtn) {
                startBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    this.startCourse(card);
                });
            }
            
            // Add progress animation
            this.addProgressAnimation(card);
        });
    }

    addHoverEffect(card) {
        card.style.transform = 'translateY(-8px)';
        card.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.3)';
    }

    removeHoverEffect(card) {
        card.style.transform = 'translateY(0)';
        card.style.boxShadow = '';
    }

    addProgressAnimation(card) {
        const progressBar = card.querySelector('.progress-bar');
        if (progressBar) {
            const progress = Math.random() * 100;
            progressBar.style.width = `${progress}%`;
            
            // Animate progress bar
            setTimeout(() => {
                progressBar.style.transition = 'width 2s ease-in-out';
            }, 500);
        }
    }

    startCourse(card) {
        const title = card.querySelector('h3')?.textContent;
        if (title) {
            this.notificationManager.showNotification(`Starting course: ${title}`, 'info');
            
            // Add course starting animation
            this.animateCourseStart(card);
        }
    }

    animateCourseStart(card) {
        const startBtn = card.querySelector('button');
        if (startBtn) {
            startBtn.style.transform = 'scale(0.95)';
            startBtn.style.backgroundColor = '#10b981';
            
            setTimeout(() => {
                startBtn.style.transform = 'scale(1)';
                startBtn.style.backgroundColor = '';
            }, 200);
        }
    }

    // ===== PROJECT INTERACTIONS =====
    setupProjectInteractions() {
        const projectCards = document.querySelectorAll('.project-card');
        
        projectCards.forEach(card => {
            const likeBtn = card.querySelector('button[class*="fa-heart"]');
            const viewBtn = card.querySelector('button[class*="fa-eye"]');
            
            if (likeBtn) {
                likeBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    this.likeProject(card);
                });
            }
            
            if (viewBtn) {
                viewBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    this.viewProject(card);
                });
            }
            
            // Add project hover effects
            this.addProjectHoverEffects(card);
        });
    }

    addProjectHoverEffects(card) {
        card.addEventListener('mouseenter', () => {
            const image = card.querySelector('.h-48');
            if (image) {
                image.style.transform = 'scale(1.05)';
                image.style.transition = 'transform 0.3s ease';
            }
        });
        
        card.addEventListener('mouseleave', () => {
            const image = card.querySelector('.h-48');
            if (image) {
                image.style.transform = 'scale(1)';
            }
        });
    }

    likeProject(card) {
        const likeBtn = card.querySelector('button[class*="fa-heart"]');
        const countSpan = likeBtn?.querySelector('span');
        
        if (likeBtn && countSpan) {
            const currentCount = parseInt(countSpan.textContent || '0');
            const newCount = currentCount + 1;
            countSpan.textContent = newCount.toString();
            
            // Add like animation
            likeBtn.style.transform = 'scale(1.2)';
            likeBtn.style.color = '#ef4444';
            
            setTimeout(() => {
                likeBtn.style.transform = 'scale(1)';
            }, 200);
            
            this.notificationManager.showNotification('Project liked! ❤️', 'success');
        }
    }

    viewProject(card) {
        const title = card.querySelector('h3')?.textContent;
        if (title) {
            this.notificationManager.showNotification(`Viewing project: ${title}`, 'info');
            
            // Add view animation
            this.animateProjectView(card);
        }
    }

    animateProjectView(card) {
        const viewBtn = card.querySelector('button[class*="fa-eye"]');
        if (viewBtn) {
            viewBtn.style.transform = 'scale(1.1)';
            viewBtn.style.color = '#3b82f6';
            
            setTimeout(() => {
                viewBtn.style.transform = 'scale(1)';
                viewBtn.style.color = '';
            }, 300);
        }
    }

    // ===== ADVANCED INTERACTIONS =====
    setupAdvancedInteractions() {
        // Add typing animation to hero title
        this.addTypingAnimation();
        
        // Add parallax scrolling effects
        this.addParallaxEffects();
        
        // Add particle effects
        this.addParticleEffects();
        
        // Add interactive elements
        this.addInteractiveElements();
        
        // Add keyboard shortcuts
        this.addKeyboardShortcuts();
    }

    addTypingAnimation() {
        const heroTitle = document.querySelector('.hero-title');
        if (heroTitle) {
            const text = heroTitle.textContent;
            heroTitle.textContent = '';
            
            let i = 0;
            const typeWriter = () => {
                if (i < text.length) {
                    heroTitle.textContent += text.charAt(i);
                    i++;
                    setTimeout(typeWriter, 100);
                }
            };
            
            setTimeout(typeWriter, 1000);
        }
    }

    addParallaxEffects() {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const parallaxElements = document.querySelectorAll('.parallax');
            
            parallaxElements.forEach(element => {
                const speed = element.dataset.speed || 0.5;
                element.style.transform = `translateY(${scrolled * speed}px)`;
            });
        });
    }

    addParticleEffects() {
        const heroSection = document.querySelector('#home');
        if (heroSection) {
            this.createParticles(heroSection);
        }
    }

    createParticles(container) {
        for (let i = 0; i < 50; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.cssText = `
                position: absolute;
                width: 2px;
                height: 2px;
                background: rgba(59, 130, 246, 0.5);
                border-radius: 50%;
                pointer-events: none;
                animation: float ${Math.random() * 10 + 5}s linear infinite;
            `;
            
            particle.style.left = Math.random() * 100 + '%';
            particle.style.top = Math.random() * 100 + '%';
            particle.style.animationDelay = Math.random() * 5 + 's';
            
            container.appendChild(particle);
        }
    }

    addInteractiveElements() {
        // Add interactive buttons with ripple effect
        const buttons = document.querySelectorAll('button');
        buttons.forEach(button => {
            button.addEventListener('click', (e) => {
                this.createRippleEffect(e, button);
            });
        });
        
        // Add interactive cards
        const cards = document.querySelectorAll('.course-card, .project-card');
        cards.forEach(card => {
            card.addEventListener('click', (e) => {
                this.createCardRipple(e, card);
            });
        });
    }

    createRippleEffect(event, element) {
        const ripple = document.createElement('span');
        const rect = element.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = event.clientX - rect.left - size / 2;
        const y = event.clientY - rect.top - size / 2;
        
        ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            left: ${x}px;
            top: ${y}px;
            background: rgba(255, 255, 255, 0.3);
            border-radius: 50%;
            transform: scale(0);
            animation: ripple 0.6s linear;
            pointer-events: none;
        `;
        
        element.style.position = 'relative';
        element.style.overflow = 'hidden';
        element.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    }

    createCardRipple(event, card) {
        const ripple = document.createElement('div');
        const rect = card.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        
        ripple.style.cssText = `
            position: absolute;
            left: ${x}px;
            top: ${y}px;
            width: 0;
            height: 0;
            background: radial-gradient(circle, rgba(59, 130, 246, 0.3) 0%, transparent 70%);
            border-radius: 50%;
            transform: translate(-50%, -50%);
            animation: cardRipple 0.8s ease-out;
            pointer-events: none;
        `;
        
        card.style.position = 'relative';
        card.style.overflow = 'hidden';
        card.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 800);
    }

    addKeyboardShortcuts() {
        document.addEventListener('keydown', (e) => {
            // Ctrl/Cmd + Enter to run code
            if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
                e.preventDefault();
                this.playgroundState.runCode();
            }
            
            // Ctrl/Cmd + S to save code
            if ((e.ctrlKey || e.metaKey) && e.key === 's') {
                e.preventDefault();
                this.saveCodeSnippet();
            }
            
            // Ctrl/Cmd + K to clear code
            if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
                e.preventDefault();
                this.playgroundState.clearCode();
            }
            
            // Escape to close mobile menu
            if (e.key === 'Escape') {
                const mobileMenu = document.getElementById('mobile-menu');
                if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
                    mobileMenu.classList.add('hidden');
                }
            }
        });
    }

    // ===== DATA LOADING =====
    async loadInitialData() {
        try {
            await Promise.all([
                this.loadCourses(),
                this.loadProjects(),
                this.loadCodeSnippets()
            ]);
        } catch (error) {
            console.error('Error loading initial data:', error);
        }
    }

    async loadCourses() {
        await new Promise(resolve => setTimeout(resolve, 500));
        console.log('📚 Courses loaded');
    }

    async loadProjects() {
        await new Promise(resolve => setTimeout(resolve, 300));
        console.log('🚀 Projects loaded');
    }

    async loadCodeSnippets() {
        await new Promise(resolve => setTimeout(resolve, 200));
        console.log('💻 Code snippets loaded');
    }

    // ===== UI UTILITIES =====
    showLoadingScreen() {
        const loadingScreen = document.getElementById('loading-screen');
        if (loadingScreen) {
            loadingScreen.style.display = 'flex';
        }
    }

    hideLoadingScreen() {
        const loadingScreen = document.getElementById('loading-screen');
        if (loadingScreen) {
            setTimeout(() => {
                loadingScreen.style.display = 'none';
            }, 1000);
        }
    }

    showError(message) {
        this.notificationManager.showNotification(message, 'error');
    }

    // ===== PUBLIC API =====
    getUser() {
        return this.user;
    }

    getCurrentTheme() {
        return this.currentTheme;
    }

    async updateUserProgress(courseId, progress) {
        if (this.user) {
            this.saveUserData();
            this.notificationManager.showNotification('Progress updated!', 'success');
        }
    }
}

// ===== PLAYGROUND STATE MANAGEMENT =====
class PlaygroundState {
    constructor() {
        this.activeTab = 'html';
        this.codeEditors = new Map();
        this.previewFrame = null;
        this.initializeEditors();
        this.setupTabSwitching();
        this.loadInitialCode();
    }

    initialize() {
        this.previewFrame = document.getElementById('preview-frame');
        this.setupCodeEditors();
    }

    initializeEditors() {
        this.codeEditors.set('html', '');
        this.codeEditors.set('css', '');
        this.codeEditors.set('js', '');
    }

    setupTabSwitching() {
        const tabButtons = document.querySelectorAll('.tab-btn');
        
        tabButtons.forEach(button => {
            button.addEventListener('click', () => {
                const tabType = button.getAttribute('data-tab');
                this.switchTab(tabType);
            });
        });
    }

    switchTab(tab) {
        // Update tab buttons
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.classList.remove('active', 'text-tech-blue', 'border-tech-blue', 'bg-dark-surface/30');
            btn.classList.add('text-gray-400');
        });
        
        const activeBtn = document.querySelector(`[data-tab="${tab}"]`);
        if (activeBtn) {
            activeBtn.classList.add('active', 'text-tech-blue', 'border-b-2', 'border-tech-blue', 'bg-dark-surface/30');
            activeBtn.classList.remove('text-gray-400');
        }

        // Update editor panes
        document.querySelectorAll('.editor-pane').forEach(pane => {
            pane.classList.add('hidden');
            pane.classList.remove('active');
        });
        
        const activePane = document.getElementById(`${tab}-editor`);
        if (activePane) {
            activePane.classList.remove('hidden');
            activePane.classList.add('active');
        }

        this.activeTab = tab;
    }

    setupCodeEditors() {
        const editors = [
            { tab: 'html', elementId: 'html-code' },
            { tab: 'css', elementId: 'css-code' },
            { tab: 'js', elementId: 'js-code' }
        ];

        editors.forEach(({ tab, elementId }) => {
            const editor = document.getElementById(elementId);
            if (editor) {
                editor.addEventListener('input', () => {
                    this.codeEditors.set(tab, editor.value);
                });
            }
        });
    }

    loadInitialCode() {
        const htmlCode = document.getElementById('html-code');
        const cssCode = document.getElementById('css-code');
        const jsCode = document.getElementById('js-code');

        if (htmlCode) this.codeEditors.set('html', htmlCode.value);
        if (cssCode) this.codeEditors.set('css', cssCode.value);
        if (jsCode) this.codeEditors.set('js', jsCode.value);
    }

    runCode() {
        if (!this.previewFrame) return;

        try {
            const fullHTML = this.createFullHTML();
            const blob = new Blob([fullHTML], { type: 'text/html' });
            const url = URL.createObjectURL(blob);
            
            this.previewFrame.src = url;
            
            setTimeout(() => {
                URL.revokeObjectURL(url);
            }, 1000);

        } catch (error) {
            console.error('Error running code:', error);
            this.showError('Terjadi kesalahan saat menjalankan kode. Periksa syntax Anda.');
        }
    }

    createFullHTML() {
        const html = this.codeEditors.get('html') || '';
        const css = this.codeEditors.get('css') || '';
        const js = this.codeEditors.get('js') || '';
        
        return `<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>TechDev Playground</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <style>${css}</style>
</head>
<body>
    ${html}
    <script>
        try {
            ${js}
        } catch (error) {
            console.error('JavaScript Error:', error);
            document.body.innerHTML += '<div style="color: red; padding: 10px; background: #ffe6e6; margin: 10px; border-radius: 5px;">Error: ' + error.message + '</div>';
        }
    </script>
</body>
</html>`;
    }

    clearCode() {
        this.codeEditors.forEach((_, tab) => {
            this.codeEditors.set(tab, '');
        });

        const editors = ['html-code', 'css-code', 'js-code'];
        editors.forEach(id => {
            const editor = document.getElementById(id);
            if (editor) {
                editor.value = '';
            }
        });

        if (this.previewFrame) {
            this.previewFrame.src = 'about:blank';
        }
    }

    createSnippet() {
        return {
            id: `snippet_${Date.now()}`,
            title: 'Playground Code',
            description: 'Code created in TechDev Academy playground',
            language: this.activeTab,
            code: this.codeEditors.get(this.activeTab) || '',
            tags: ['playground', 'demo'],
            author: 'Current User',
            likes: 0,
            createdAt: new Date()
        };
    }

    showError(message) {
        if (this.previewFrame) {
            this.previewFrame.srcdoc = `
                <html>
                <body style="font-family: Arial, sans-serif; padding: 20px; color: #d32f2f; background: #1a1a1a;">
                    <h3>❌ Error</h3>
                    <p>${message}</p>
                </body>
                </html>
            `;
        }
    }
}

// ===== NOTIFICATION MANAGER =====
class NotificationManager {
    constructor() {
        this.notifications = [];
    }

    showNotification(message, type = 'info') {
        const notification = this.createNotification(message, type);
        document.body.appendChild(notification);
        this.notifications.push(notification);

        setTimeout(() => {
            this.removeNotification(notification);
        }, 5000);
    }

    createNotification(message, type) {
        const notification = document.createElement('div');
        notification.className = `fixed top-20 right-4 z-50 max-w-sm w-full bg-dark-card border border-gray-700 rounded-lg shadow-lg transform transition-all duration-300 translate-x-full`;
        
        const colors = {
            success: 'border-tech-emerald text-tech-emerald',
            error: 'border-tech-red text-tech-red',
            info: 'border-tech-blue text-tech-blue',
            warning: 'border-tech-orange text-tech-orange'
        };

        const icons = {
            success: 'fas fa-check-circle',
            error: 'fas fa-exclamation-circle',
            info: 'fas fa-info-circle',
            warning: 'fas fa-exclamation-triangle'
        };

        notification.innerHTML = `
            <div class="p-4">
                <div class="flex items-center">
                    <i class="${icons[type]} ${colors[type]} mr-3"></i>
                    <p class="text-white text-sm">${message}</p>
                    <button class="ml-auto text-gray-400 hover:text-white">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
            </div>
        `;

        const closeBtn = notification.querySelector('button');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                this.removeNotification(notification);
            });
        }

        setTimeout(() => {
            notification.classList.remove('translate-x-full');
        }, 100);

        return notification;
    }

    removeNotification(notification) {
        notification.classList.add('translate-x-full');
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
            const index = this.notifications.indexOf(notification);
            if (index > -1) {
                this.notifications.splice(index, 1);
            }
        }, 300);
    }
}

// ===== PROGRESS TRACKER =====
class ProgressTracker {
    constructor() {
        this.progressData = new Map();
    }

    updateProgress(courseId, progress) {
        this.progressData.set(courseId, Math.min(100, Math.max(0, progress)));
        this.saveProgress();
    }

    getProgress(courseId) {
        return this.progressData.get(courseId) || 0;
    }

    saveProgress() {
        const data = Object.fromEntries(this.progressData);
        localStorage.setItem('techdev_progress', JSON.stringify(data));
    }

    loadProgress() {
        const saved = localStorage.getItem('techdev_progress');
        if (saved) {
            const data = JSON.parse(saved);
            this.progressData = new Map(Object.entries(data).map(([k, v]) => [parseInt(k), v]));
        }
    }
}

// ===== CODE SNIPPET MANAGER =====
class CodeSnippetManager {
    constructor() {
        this.snippets = [];
    }

    async saveSnippet(snippet) {
        this.snippets.push(snippet);
        this.saveSnippets();
    }

    getSnippets() {
        return [...this.snippets];
    }

    saveSnippets() {
        localStorage.setItem('techdev_snippets', JSON.stringify(this.snippets));
    }

    loadSnippets() {
        const saved = localStorage.getItem('techdev_snippets');
        if (saved) {
            this.snippets = JSON.parse(saved);
        }
    }
}

// ===== PROJECT MANAGER =====
class ProjectManager {
    constructor() {
        this.projects = [];
    }

    async loadProjects() {
        await new Promise(resolve => setTimeout(resolve, 500));
        return this.projects;
    }

    async saveProject(project) {
        this.projects.push(project);
    }
}

// ===== CSS ANIMATIONS =====
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    @keyframes cardRipple {
        to {
            width: 300px;
            height: 300px;
            opacity: 0;
        }
    }
    
    @keyframes float {
        0%, 100% { transform: translateY(0px); }
        50% { transform: translateY(-20px); }
    }
    
    .particle {
        animation: float 6s ease-in-out infinite;
    }
`;
document.head.appendChild(style);

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', () => {
    const app = new TechDevAcademy();
    
    // Make app globally available for debugging
    window.techDevApp = app;
    
    console.log('🎉 TechDev Academy loaded successfully!');
    console.log('💡 Keyboard shortcuts:');
    console.log('   Ctrl/Cmd + Enter: Run code');
    console.log('   Ctrl/Cmd + S: Save snippet');
    console.log('   Ctrl/Cmd + K: Clear code');
    console.log('   Escape: Close mobile menu');
});