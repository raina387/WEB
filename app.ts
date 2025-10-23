// TypeScript untuk TechDev Academy - Advanced Features
// Modern web development platform dengan fitur canggih

// ===== INTERFACES & TYPES =====
interface User {
    id: number;
    name: string;
    email: string;
    avatar?: string;
    role: 'student' | 'instructor' | 'admin';
    progress: ProgressData;
    preferences: UserPreferences;
}

interface ProgressData {
    completedCourses: number[];
    currentCourse?: number;
    totalHours: number;
    achievements: Achievement[];
    streak: number;
}

interface Achievement {
    id: string;
    title: string;
    description: string;
    icon: string;
    unlockedAt: Date;
    category: 'learning' | 'coding' | 'community' | 'project';
}

interface UserPreferences {
    theme: 'dark' | 'light' | 'auto';
    language: 'id' | 'en';
    notifications: NotificationSettings;
    codeEditor: EditorSettings;
}

interface NotificationSettings {
    email: boolean;
    push: boolean;
    discord: boolean;
    achievements: boolean;
}

interface EditorSettings {
    theme: string;
    fontSize: number;
    tabSize: number;
    autoComplete: boolean;
    syntaxHighlighting: boolean;
}

interface Course {
    id: number;
    title: string;
    description: string;
    level: 'beginner' | 'intermediate' | 'advanced' | 'expert';
    duration: number; // hours
    technologies: string[];
    instructor: string;
    rating: number;
    studentsCount: number;
    price: number;
    isFree: boolean;
    modules: CourseModule[];
}

interface CourseModule {
    id: number;
    title: string;
    type: 'video' | 'text' | 'interactive' | 'quiz' | 'project';
    duration: number;
    isCompleted: boolean;
    content: string;
}

interface Project {
    id: number;
    title: string;
    description: string;
    technologies: string[];
    author: User;
    likes: number;
    views: number;
    createdAt: Date;
    repositoryUrl?: string;
    demoUrl?: string;
    images: string[];
}

interface CodeSnippet {
    id: string;
    title: string;
    description: string;
    language: PlaygroundTab | 'python' | 'react' | 'vue';
    code: string;
    tags: string[];
    author: string;
    likes: number;
    createdAt: Date;
}

// ===== ENUMS =====
enum ThemeMode {
    DARK = 'dark',
    LIGHT = 'light',
    AUTO = 'auto'
}

enum NotificationType {
    ACHIEVEMENT = 'achievement',
    COURSE_UPDATE = 'course_update',
    COMMUNITY = 'community',
    SYSTEM = 'system'
}

enum PlaygroundTab {
    HTML = 'html',
    CSS = 'css',
    JS = 'js'
}

// ===== MAIN APPLICATION CLASS =====
class TechDevAcademy {
    private user: User | null = null;
    private currentTheme: ThemeMode = ThemeMode.DARK;
    private playgroundState: PlaygroundState;
    private notificationManager: NotificationManager;
    private progressTracker: ProgressTracker;
    private codeSnippetManager: CodeSnippetManager;
    private projectManager: ProjectManager;

    constructor() {
        this.playgroundState = new PlaygroundState();
        this.notificationManager = new NotificationManager();
        this.progressTracker = new ProgressTracker();
        this.codeSnippetManager = new CodeSnippetManager();
        this.projectManager = new ProjectManager();
        
        this.init();
    }

    private async init(): Promise<void> {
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
    private async loadUserData(): Promise<void> {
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

    private createDemoUser(): User {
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

    private saveUserData(): void {
        if (this.user) {
            localStorage.setItem('techdev_user', JSON.stringify(this.user));
        }
    }

    // ===== THEME MANAGEMENT =====
    private initializeTheme(): void {
        const savedTheme = localStorage.getItem('techdev_theme') as ThemeMode;
        if (savedTheme && Object.values(ThemeMode).includes(savedTheme)) {
            this.currentTheme = savedTheme;
        }
        
        this.applyTheme();
        this.updateThemeToggle();
    }

    private applyTheme(): void {
        const body = document.body;
        const themeToggle = document.getElementById('theme-toggle');
        const mobileThemeToggle = document.getElementById('mobile-theme-toggle');
        
        if (this.currentTheme === ThemeMode.DARK) {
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

    private toggleTheme(): void {
        this.currentTheme = this.currentTheme === ThemeMode.DARK ? ThemeMode.LIGHT : ThemeMode.DARK;
        localStorage.setItem('techdev_theme', this.currentTheme);
        this.applyTheme();
    }

    private updateThemeToggle(): void {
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
    private setupEventListeners(): void {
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

    private setupMobileMenu(): void {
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

    private setupNavigation(): void {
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

    private setupScrollSpy(): void {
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

    private updateActiveNavLink(sectionId: string, navLinks: NodeListOf<Element>): void {
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${sectionId}`) {
                link.classList.add('active');
            }
        });
    }

    private setupSmoothScrolling(): void {
        // Smooth scrolling is handled by CSS scroll-behavior
        // Additional JavaScript can be added here if needed
    }

    private scrollToSection(sectionId: string): void {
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
    private initializePlayground(): void {
        this.playgroundState.initialize();
    }

    private setupPlaygroundControls(): void {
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

    private async saveCodeSnippet(): Promise<void> {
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
    private setupCourseInteractions(): void {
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

    private startCourse(card: Element): void {
        const title = card.querySelector('h3')?.textContent;
        if (title) {
            this.notificationManager.showNotification(`Starting course: ${title}`, 'info');
            // Add course starting logic here
        }
    }

    // ===== PROJECT INTERACTIONS =====
    private setupProjectInteractions(): void {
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

    private likeProject(card: Element): void {
        const likeBtn = card.querySelector('button[class*="fa-heart"]');
        const countSpan = likeBtn?.querySelector('span');
        
        if (likeBtn && countSpan) {
            const currentCount = parseInt(countSpan.textContent || '0');
            const newCount = currentCount + 1;
            countSpan.textContent = newCount.toString();
            
            likeBtn.classList.add('text-tech-red');
            this.notificationManager.showNotification('Project liked!', 'success');
        }
    }

    private viewProject(card: Element): void {
        const title = card.querySelector('h3')?.textContent;
        if (title) {
            this.notificationManager.showNotification(`Viewing project: ${title}`, 'info');
            // Add project viewing logic here
        }
    }

    // ===== DATA LOADING =====
    private async loadInitialData(): Promise<void> {
        try {
            // Load courses, projects, and other data
            await Promise.all([
                this.loadCourses(),
                this.loadProjects(),
                this.loadCodeSnippets()
            ]);
        } catch (error) {
            console.error('Error loading initial data:', error);
        }
    }

    private async loadCourses(): Promise<void> {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 500));
        console.log('📚 Courses loaded');
    }

    private async loadProjects(): Promise<void> {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 300));
        console.log('🚀 Projects loaded');
    }

    private async loadCodeSnippets(): Promise<void> {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 200));
        console.log('💻 Code snippets loaded');
    }

    // ===== UI UTILITIES =====
    private showLoadingScreen(): void {
        const loadingScreen = document.getElementById('loading-screen');
        if (loadingScreen) {
            loadingScreen.style.display = 'flex';
        }
    }

    private hideLoadingScreen(): void {
        const loadingScreen = document.getElementById('loading-screen');
        if (loadingScreen) {
            setTimeout(() => {
                loadingScreen.style.display = 'none';
            }, 1000);
        }
    }

    private showError(message: string): void {
        this.notificationManager.showNotification(message, 'error');
    }

    // ===== PUBLIC API =====
    public getUser(): User | null {
        return this.user;
    }

    public getCurrentTheme(): ThemeMode {
        return this.currentTheme;
    }

    public async updateUserProgress(courseId: number, progress: number): Promise<void> {
        if (this.user) {
            // Update progress logic here
            this.saveUserData();
            this.notificationManager.showNotification('Progress updated!', 'success');
        }
    }
}

// ===== PLAYGROUND STATE MANAGEMENT =====
class PlaygroundState {
    private activeTab: PlaygroundTab = PlaygroundTab.HTML;
    private codeEditors: Map<PlaygroundTab, string> = new Map();
    private previewFrame: HTMLIFrameElement | null = null;

    constructor() {
        this.initializeEditors();
        this.setupTabSwitching();
        this.loadInitialCode();
    }

    public initialize(): void {
        this.previewFrame = document.getElementById('preview-frame') as HTMLIFrameElement;
        this.setupCodeEditors();
    }

    private initializeEditors(): void {
        this.codeEditors.set(PlaygroundTab.HTML, '');
        this.codeEditors.set(PlaygroundTab.CSS, '');
        this.codeEditors.set(PlaygroundTab.JS, '');
    }

    private setupTabSwitching(): void {
        const tabButtons = document.querySelectorAll('.tab-btn');
        
        tabButtons.forEach(button => {
            button.addEventListener('click', () => {
                const tabType = button.getAttribute('data-tab') as PlaygroundTab;
                this.switchTab(tabType);
            });
        });
    }

    private switchTab(tab: PlaygroundTab): void {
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

    private setupCodeEditors(): void {
        const editors = [
            { tab: PlaygroundTab.HTML, elementId: 'html-code' },
            { tab: PlaygroundTab.CSS, elementId: 'css-code' },
            { tab: PlaygroundTab.JS, elementId: 'js-code' }
        ];

        editors.forEach(({ tab, elementId }) => {
            const editor = document.getElementById(elementId) as HTMLTextAreaElement;
            if (editor) {
                editor.addEventListener('input', () => {
                    this.codeEditors.set(tab, editor.value);
                });
            }
        });
    }

    private loadInitialCode(): void {
        // Load initial code for each editor
        const htmlCode = document.getElementById('html-code') as HTMLTextAreaElement;
        const cssCode = document.getElementById('css-code') as HTMLTextAreaElement;
        const jsCode = document.getElementById('js-code') as HTMLTextAreaElement;

        if (htmlCode) this.codeEditors.set(PlaygroundTab.HTML, htmlCode.value);
        if (cssCode) this.codeEditors.set(PlaygroundTab.CSS, cssCode.value);
        if (jsCode) this.codeEditors.set(PlaygroundTab.JS, jsCode.value);
    }

    public runCode(): void {
        if (!this.previewFrame) return;

        try {
            const fullHTML = this.createFullHTML();
            const blob = new Blob([fullHTML], { type: 'text/html' });
            const url = URL.createObjectURL(blob);
            
            this.previewFrame.src = url;
            
            // Clean up previous URL
            setTimeout(() => {
                URL.revokeObjectURL(url);
            }, 1000);

        } catch (error) {
            console.error('Error running code:', error);
            this.showError('Terjadi kesalahan saat menjalankan kode. Periksa syntax Anda.');
        }
    }

    private createFullHTML(): string {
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

    public clearCode(): void {
        this.codeEditors.forEach((_, tab) => {
            this.codeEditors.set(tab, '');
        });

        // Clear textarea elements
        const editors = ['html-code', 'css-code', 'js-code', 'ts-code'];
        editors.forEach(id => {
            const editor = document.getElementById(id) as HTMLTextAreaElement;
            if (editor) {
                editor.value = '';
            }
        });

        // Clear preview
        if (this.previewFrame) {
            this.previewFrame.src = 'about:blank';
        }
    }

    public createSnippet(): CodeSnippet {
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

    private showError(message: string): void {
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
    private notifications: HTMLElement[] = [];

    public showNotification(message: string, type: 'success' | 'error' | 'info' | 'warning' = 'info'): void {
        const notification = this.createNotification(message, type);
        document.body.appendChild(notification);
        this.notifications.push(notification);

        // Auto remove after 5 seconds
        setTimeout(() => {
            this.removeNotification(notification);
        }, 5000);
    }

    private createNotification(message: string, type: string): HTMLElement {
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
                    <i class="${icons[type as keyof typeof icons]} ${colors[type as keyof typeof colors]} mr-3"></i>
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

    private removeNotification(notification: HTMLElement): void {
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
    private progressData: Map<number, number> = new Map();

    public updateProgress(courseId: number, progress: number): void {
        this.progressData.set(courseId, Math.min(100, Math.max(0, progress)));
        this.saveProgress();
    }

    public getProgress(courseId: number): number {
        return this.progressData.get(courseId) || 0;
    }

    private saveProgress(): void {
        const data = Object.fromEntries(this.progressData);
        localStorage.setItem('techdev_progress', JSON.stringify(data));
    }

    public loadProgress(): void {
        const saved = localStorage.getItem('techdev_progress');
        if (saved) {
            const data = JSON.parse(saved);
            this.progressData = new Map(Object.entries(data).map(([k, v]) => [parseInt(k), v as number]));
        }
    }
}

// ===== CODE SNIPPET MANAGER =====
class CodeSnippetManager {
    private snippets: CodeSnippet[] = [];

    public async saveSnippet(snippet: CodeSnippet): Promise<void> {
        this.snippets.push(snippet);
        this.saveSnippets();
    }

    public getSnippets(): CodeSnippet[] {
        return [...this.snippets];
    }

    private saveSnippets(): void {
        localStorage.setItem('techdev_snippets', JSON.stringify(this.snippets));
    }

    public loadSnippets(): void {
        const saved = localStorage.getItem('techdev_snippets');
        if (saved) {
            this.snippets = JSON.parse(saved);
        }
    }
}

// ===== PROJECT MANAGER =====
class ProjectManager {
    private projects: Project[] = [];

    public async loadProjects(): Promise<Project[]> {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 500));
        return this.projects;
    }

    public async saveProject(project: Project): Promise<void> {
        this.projects.push(project);
        // Save to localStorage or API
    }
}

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', () => {
    const app = new TechDevAcademy();
    
    // Make app globally available for debugging
    (window as any).techDevApp = app;
    
    console.log('🎉 TechDev Academy loaded successfully!');
});

// Export for potential module usage
export default TechDevAcademy;
export { User, Course, Project, CodeSnippet, ThemeMode, NotificationType, PlaygroundTab };
