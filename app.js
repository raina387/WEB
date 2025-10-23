// TypeScript untuk TechDev Academy - Advanced Features
// Modern web development platform dengan fitur canggih
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
// ===== ENUMS =====
var ThemeMode;
(function (ThemeMode) {
    ThemeMode["DARK"] = "dark";
    ThemeMode["LIGHT"] = "light";
    ThemeMode["AUTO"] = "auto";
})(ThemeMode || (ThemeMode = {}));
var NotificationType;
(function (NotificationType) {
    NotificationType["ACHIEVEMENT"] = "achievement";
    NotificationType["COURSE_UPDATE"] = "course_update";
    NotificationType["COMMUNITY"] = "community";
    NotificationType["SYSTEM"] = "system";
})(NotificationType || (NotificationType = {}));
var PlaygroundTab;
(function (PlaygroundTab) {
    PlaygroundTab["HTML"] = "html";
    PlaygroundTab["CSS"] = "css";
    PlaygroundTab["JS"] = "js";
})(PlaygroundTab || (PlaygroundTab = {}));
// ===== MAIN APPLICATION CLASS =====
class TechDevAcademy {
    constructor() {
        this.user = null;
        this.currentTheme = ThemeMode.DARK;
        this.playgroundState = new PlaygroundState();
        this.notificationManager = new NotificationManager();
        this.progressTracker = new ProgressTracker();
        this.codeSnippetManager = new CodeSnippetManager();
        this.projectManager = new ProjectManager();
        this.init();
    }
    init() {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                // Initialize loading screen
                this.showLoadingScreen();
                // Load user data
                yield this.loadUserData();
                // Initialize theme
                this.initializeTheme();
                // Setup event listeners
                this.setupEventListeners();
                // Initialize playground
                this.initializePlayground();
                // Load initial data
                yield this.loadInitialData();
                // Hide loading screen
                this.hideLoadingScreen();
                console.log('🚀 TechDev Academy initialized successfully!');
            }
            catch (error) {
                console.error('❌ Failed to initialize TechDev Academy:', error);
                this.showError('Failed to initialize application. Please refresh the page.');
            }
        });
    }
    // ===== USER MANAGEMENT =====
    loadUserData() {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const savedUser = localStorage.getItem('techdev_user');
                if (savedUser) {
                    this.user = JSON.parse(savedUser);
                }
                else {
                    // Create demo user
                    this.user = this.createDemoUser();
                    this.saveUserData();
                }
            }
            catch (error) {
                console.error('Error loading user data:', error);
                this.user = this.createDemoUser();
            }
        });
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
        if (savedTheme && Object.values(ThemeMode).includes(savedTheme)) {
            this.currentTheme = savedTheme;
        }
        this.applyTheme();
        this.updateThemeToggle();
    }
    applyTheme() {
        const body = document.body;
        const themeToggle = document.getElementById('theme-toggle');
        const mobileThemeToggle = document.getElementById('mobile-theme-toggle');
        if (this.currentTheme === ThemeMode.DARK) {
            body.classList.add('dark');
            body.classList.remove('light');
        }
        else {
            body.classList.add('light');
            body.classList.remove('dark');
        }
        // Update toggle icons
        if (themeToggle) {
            const icon = themeToggle.querySelector('i');
            if (icon) {
                icon.className = this.currentTheme === ThemeMode.DARK ? 'fas fa-sun text-yellow-400' : 'fas fa-moon text-tech-blue';
            }
        }
        if (mobileThemeToggle) {
            const icon = mobileThemeToggle.querySelector('i');
            const text = mobileThemeToggle.querySelector('span');
            if (icon) {
                icon.className = this.currentTheme === ThemeMode.DARK ? 'fas fa-sun text-yellow-400' : 'fas fa-moon text-tech-blue';
            }
            if (text) {
                text.textContent = this.currentTheme === ThemeMode.DARK ? 'Light Mode' : 'Dark Mode';
            }
        }
    }
    toggleTheme() {
        this.currentTheme = this.currentTheme === ThemeMode.DARK ? ThemeMode.LIGHT : ThemeMode.DARK;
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
        // Additional JavaScript can be added here if needed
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
    saveCodeSnippet() {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const snippet = this.playgroundState.createSnippet();
                yield this.codeSnippetManager.saveSnippet(snippet);
                this.notificationManager.showNotification('Code snippet saved successfully!', 'success');
            }
            catch (error) {
                console.error('Error saving code snippet:', error);
                this.notificationManager.showNotification('Failed to save code snippet', 'error');
            }
        });
    }
    // ===== COURSE INTERACTIONS =====
    setupCourseInteractions() {
        const courseCards = document.querySelectorAll('.course-card');
        courseCards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                card.classList.add('hover:transform', 'hover:-translate-y-2');
            });
            card.addEventListener('mouseleave', () => {
                card.classList.remove('hover:transform', 'hover:-translate-y-2');
            });
            const startBtn = card.querySelector('button');
            if (startBtn) {
                startBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    this.startCourse(card);
                });
            }
        });
    }
    startCourse(card) {
        var _a;
        const title = (_a = card.querySelector('h3')) === null || _a === void 0 ? void 0 : _a.textContent;
        if (title) {
            this.notificationManager.showNotification(`Starting course: ${title}`, 'info');
            // Add course starting logic here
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
        });
    }
    likeProject(card) {
        const likeBtn = card.querySelector('button[class*="fa-heart"]');
        const countSpan = likeBtn === null || likeBtn === void 0 ? void 0 : likeBtn.querySelector('span');
        if (likeBtn && countSpan) {
            const currentCount = parseInt(countSpan.textContent || '0');
            const newCount = currentCount + 1;
            countSpan.textContent = newCount.toString();
            likeBtn.classList.add('text-tech-red');
            this.notificationManager.showNotification('Project liked!', 'success');
        }
    }
    viewProject(card) {
        var _a;
        const title = (_a = card.querySelector('h3')) === null || _a === void 0 ? void 0 : _a.textContent;
        if (title) {
            this.notificationManager.showNotification(`Viewing project: ${title}`, 'info');
            // Add project viewing logic here
        }
    }
    // ===== DATA LOADING =====
    loadInitialData() {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                // Load courses, projects, and other data
                yield Promise.all([
                    this.loadCourses(),
                    this.loadProjects(),
                    this.loadCodeSnippets()
                ]);
            }
            catch (error) {
                console.error('Error loading initial data:', error);
            }
        });
    }
    loadCourses() {
        return __awaiter(this, void 0, void 0, function* () {
            // Simulate API call
            yield new Promise(resolve => setTimeout(resolve, 500));
            console.log('📚 Courses loaded');
        });
    }
    loadProjects() {
        return __awaiter(this, void 0, void 0, function* () {
            // Simulate API call
            yield new Promise(resolve => setTimeout(resolve, 300));
            console.log('🚀 Projects loaded');
        });
    }
    loadCodeSnippets() {
        return __awaiter(this, void 0, void 0, function* () {
            // Simulate API call
            yield new Promise(resolve => setTimeout(resolve, 200));
            console.log('💻 Code snippets loaded');
        });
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
    updateUserProgress(courseId, progress) {
        return __awaiter(this, void 0, void 0, function* () {
            if (this.user) {
                // Update progress logic here
                this.saveUserData();
                this.notificationManager.showNotification('Progress updated!', 'success');
            }
        });
    }
}
// ===== PLAYGROUND STATE MANAGEMENT =====
class PlaygroundState {
    constructor() {
        this.activeTab = PlaygroundTab.HTML;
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
        this.codeEditors.set(PlaygroundTab.HTML, '');
        this.codeEditors.set(PlaygroundTab.CSS, '');
        this.codeEditors.set(PlaygroundTab.JS, '');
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
            { tab: PlaygroundTab.HTML, elementId: 'html-code' },
            { tab: PlaygroundTab.CSS, elementId: 'css-code' },
            { tab: PlaygroundTab.JS, elementId: 'js-code' }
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
        // Load initial code for each editor
        const htmlCode = document.getElementById('html-code');
        const cssCode = document.getElementById('css-code');
        const jsCode = document.getElementById('js-code');
        if (htmlCode)
            this.codeEditors.set(PlaygroundTab.HTML, htmlCode.value);
        if (cssCode)
            this.codeEditors.set(PlaygroundTab.CSS, cssCode.value);
        if (jsCode)
            this.codeEditors.set(PlaygroundTab.JS, jsCode.value);
    }
    runCode() {
        if (!this.previewFrame)
            return;
        try {
            const fullHTML = this.createFullHTML();
            const blob = new Blob([fullHTML], { type: 'text/html' });
            const url = URL.createObjectURL(blob);
            this.previewFrame.src = url;
            // Clean up previous URL
            setTimeout(() => {
                URL.revokeObjectURL(url);
            }, 1000);
        }
        catch (error) {
            console.error('Error running code:', error);
            this.showError('Terjadi kesalahan saat menjalankan kode. Periksa syntax Anda.');
        }
    }
    createFullHTML() {
        const html = this.codeEditors.get(PlaygroundTab.HTML) || '';
        const css = this.codeEditors.get(PlaygroundTab.CSS) || '';
        const js = this.codeEditors.get(PlaygroundTab.JS) || '';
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
        // Clear textarea elements
        const editors = ['html-code', 'css-code', 'js-code', 'ts-code'];
        editors.forEach(id => {
            const editor = document.getElementById(id);
            if (editor) {
                editor.value = '';
            }
        });
        // Clear preview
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
        // Auto remove after 5 seconds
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
        // Add click to close
        const closeBtn = notification.querySelector('button');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                this.removeNotification(notification);
            });
        }
        // Animate in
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
    saveSnippet(snippet) {
        return __awaiter(this, void 0, void 0, function* () {
            this.snippets.push(snippet);
            this.saveSnippets();
        });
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
    loadProjects() {
        return __awaiter(this, void 0, void 0, function* () {
            // Simulate API call
            yield new Promise(resolve => setTimeout(resolve, 500));
            return this.projects;
        });
    }
    saveProject(project) {
        return __awaiter(this, void 0, void 0, function* () {
            this.projects.push(project);
            // Save to localStorage or API
        });
    }
}
// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', () => {
    const app = new TechDevAcademy();
    // Make app globally available for debugging
    window.techDevApp = app;
    console.log('🎉 TechDev Academy loaded successfully!');
});
// Export for potential module usage
export default TechDevAcademy;
export { ThemeMode, NotificationType, PlaygroundTab };
