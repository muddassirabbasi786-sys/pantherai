// Panther AI - Main JavaScript Functionality
class PantherAI {
    constructor() {
        this.apiKey = null;
        this.isGenerating = false;
        this.generatedImages = [];
        this.currentMode = 'single';
        this.preferences = {
            autoSave: true,
            showAdvanced: false,
            darkMode: true,
            defaultStyle: 'photorealistic',
            defaultAspectRatio: '16:9'
        };
        
        this.init();
    }

    init() {
        this.loadPreferences();
        this.checkApiKey();
        this.initializeEventListeners();
        this.initializeAnimations();
        this.initializeParticles();
        this.loadGeneratedImages();
    }

    // API Key Management
    checkApiKey() {
        this.apiKey = localStorage.getItem('pantherai_api_key');
        if (!this.apiKey) {
            this.showApiModal();
        }
    }

    showApiModal() {
        const modal = document.getElementById('api-modal');
        const saveBtn = document.getElementById('save-api-key');
        const cancelBtn = document.getElementById('cancel-api-key');
        const apiInput = document.getElementById('api-key-input');

        modal.classList.remove('hidden');

        saveBtn.onclick = () => {
            const key = apiInput.value.trim();
            if (key) {
                this.saveApiKey(key);
                modal.classList.add('hidden');
                this.showNotification('API key saved successfully!', 'success');
            } else {
                this.showNotification('Please enter a valid API key', 'error');
            }
        };

        cancelBtn.onclick = () => {
            modal.classList.add('hidden');
            this.showNotification('API key is required to generate images', 'warning');
        };
    }

    saveApiKey(key) {
        this.apiKey = key;
        localStorage.setItem('pantherai_api_key', key);
    }

    // Event Listeners
    initializeEventListeners() {
        // Mode toggle
        const singleModeBtn = document.getElementById('single-mode-btn');
        const bulkModeBtn = document.getElementById('bulk-mode-btn');
        const singleControls = document.getElementById('single-controls');
        const bulkControls = document.getElementById('bulk-controls');

        singleModeBtn.addEventListener('click', () => {
            this.switchMode('single');
            singleModeBtn.classList.add('active');
            bulkModeBtn.classList.remove('active');
            singleControls.classList.remove('hidden');
            bulkControls.classList.add('hidden');
        });

        bulkModeBtn.addEventListener('click', () => {
            this.switchMode('bulk');
            bulkModeBtn.classList.add('active');
            singleModeBtn.classList.remove('active');
            bulkControls.classList.remove('hidden');
            singleControls.classList.add('hidden');
        });

        // Aspect ratio buttons
        document.querySelectorAll('.aspect-ratio-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.aspect-ratio-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
            });
        });

        // Advanced options toggle
        const advancedToggle = document.getElementById('advanced-toggle');
        const advancedOptions = document.getElementById('advanced-options');
        const advancedArrow = document.getElementById('advanced-arrow');

        advancedToggle.addEventListener('click', () => {
            advancedOptions.classList.toggle('hidden');
            advancedArrow.classList.toggle('rotate-180');
        });

        // Prompt counter
        const promptInput = document.getElementById('prompt-input');
        const promptCounter = document.getElementById('prompt-counter');

        promptInput.addEventListener('input', () => {
            const length = promptInput.value.length;
            promptCounter.textContent = `${length}/500`;
            if (length > 450) {
                promptCounter.classList.add('text-red-400');
            } else {
                promptCounter.classList.remove('text-red-400');
            }
        });

        // Generate button
        const generateBtn = document.getElementById('generate-btn');
        generateBtn.addEventListener('click', () => {
            if (!this.isGenerating) {
                this.generateImages();
            }
        });

        // File upload
        const uploadBtn = document.getElementById('upload-btn');
        const fileInput = document.getElementById('file-upload');

        uploadBtn.addEventListener('click', () => fileInput.click());
        fileInput.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) {
                this.handleFileUpload(file);
            }
        });

        // Download all functionality
        document.getElementById('download-all-btn').addEventListener('click', () => {
            this.downloadAllImages();
        });
    }

    switchMode(mode) {
        this.currentMode = mode;
        this.updateGenerateButton();
    }

    updateGenerateButton() {
        const btnText = document.getElementById('btn-text');
        if (this.currentMode === 'single') {
            btnText.textContent = 'Generate Images';
        } else {
            btnText.textContent = 'Start Bulk Generation';
        }
    }

    // Image Generation
    async generateImages() {
        if (!this.apiKey) {
            this.showApiModal();
            return;
        }

        const prompt = document.getElementById('prompt-input').value.trim();
        if (!prompt) {
            this.showNotification('Please enter a prompt', 'error');
            return;
        }

        this.isGenerating = true;
        this.showGeneratingState();

        try {
            if (this.currentMode === 'single') {
                await this.generateSingleImage(prompt);
            } else {
                await this.generateBulkImages();
            }
        } catch (error) {
            this.showNotification('Generation failed. Please try again.', 'error');
            console.error('Generation error:', error);
        } finally {
            this.isGenerating = false;
            this.hideGeneratingState();
        }
    }

    async generateSingleImage(prompt) {
        const style = document.getElementById('style-select').value;
        const aspectRatio = document.querySelector('.aspect-ratio-btn.active').dataset.ratio;
        const resolution = document.getElementById('resolution-select').value;
        const variations = parseInt(document.getElementById('variations-slider').value);
        
        // Show progress
        this.showProgress(0);

        // Simulate API call with progress updates
        for (let i = 0; i <= 100; i += 10) {
            this.updateProgress(i);
            await new Promise(resolve => setTimeout(resolve, 200));
        }

        // Generate mock images (replace with actual API call)
        const generatedImages = [];
        for (let i = 0; i < variations; i++) {
            generatedImages.push({
                id: Date.now() + i,
                src: this.getSampleImageSrc(style),
                prompt: prompt,
                style: style,
                aspectRatio: aspectRatio,
                resolution: resolution,
                timestamp: new Date().toISOString()
            });
        }

        this.displayGeneratedImages(generatedImages);
        this.saveGeneratedImages(generatedImages);
        
        this.showNotification(`Successfully generated ${variations} image${variations > 1 ? 's' : ''}!`, 'success');
    }

    async generateBulkImages() {
        // Show file upload if no file selected
        const fileInput = document.getElementById('file-upload');
        if (!fileInput.files[0]) {
            this.showNotification('Please upload a CSV or JSON file with prompts', 'error');
            return;
        }

        const concurrency = parseInt(document.getElementById('concurrency-slider').value);
        const delay = parseInt(document.getElementById('delay-slider').value);
        
        // Simulate bulk generation
        const totalImages = 10; // Mock total
        this.showProgress(0);

        for (let i = 0; i <= totalImages; i++) {
            const progress = (i / totalImages) * 100;
            this.updateProgress(progress);
            await new Promise(resolve => setTimeout(resolve, delay * 1000));
        }

        // Generate mock bulk images
        const bulkImages = [];
        for (let i = 0; i < totalImages; i++) {
            bulkImages.push({
                id: Date.now() + i,
                src: this.getSampleImageSrc('photorealistic'),
                prompt: `Bulk generated image ${i + 1}`,
                style: 'photorealistic',
                aspectRatio: '16:9',
                resolution: '1920x1080',
                timestamp: new Date().toISOString()
            });
        }

        this.displayGeneratedImages(bulkImages);
        this.saveGeneratedImages(bulkImages);
        
        this.showNotification(`Bulk generation completed! ${totalImages} images generated.`, 'success');
    }

    getSampleImageSrc(style) {
        const styleMap = {
            'photorealistic': './resources/sample-1.jpg',
            'artistic': './resources/sample-3.jpg',
            'digital-art': './resources/sample-2.jpg',
            'anime': './resources/sample-2.jpg',
            'sketch': './resources/sample-3.jpg',
            'abstract': './resources/sample-3.jpg'
        };
        return styleMap[style] || './resources/sample-1.jpg';
    }

    // File Upload Handling
    handleFileUpload(file) {
        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                if (file.name.endsWith('.json')) {
                    const data = JSON.parse(e.target.result);
                    this.processBulkData(data);
                } else if (file.name.endsWith('.csv')) {
                    const csv = e.target.result;
                    this.processCSVData(csv);
                }
            } catch (error) {
                this.showNotification('Invalid file format. Please check the file structure.', 'error');
            }
        };
        reader.readAsText(file);
    }

    processBulkData(data) {
        if (Array.isArray(data)) {
            this.showNotification(`Loaded ${data.length} prompts from file`, 'success');
        } else {
            this.showNotification('Invalid JSON structure. Expected an array of prompts.', 'error');
        }
    }

    processCSVData(csv) {
        const lines = csv.split('\n').filter(line => line.trim());
        this.showNotification(`Loaded ${lines.length - 1} prompts from CSV file`, 'success');
    }

    // UI State Management
    showGeneratingState() {
        const btnText = document.getElementById('btn-text');
        const btnLoading = document.getElementById('btn-loading');
        const generateBtn = document.getElementById('generate-btn');

        btnText.classList.add('hidden');
        btnLoading.classList.remove('hidden');
        generateBtn.disabled = true;
    }

    hideGeneratingState() {
        const btnText = document.getElementById('btn-text');
        const btnLoading = document.getElementById('btn-loading');
        const generateBtn = document.getElementById('generate-btn');

        btnText.classList.remove('hidden');
        btnLoading.classList.add('hidden');
        generateBtn.disabled = false;
    }

    showProgress(percent) {
        const progressContainer = document.getElementById('progress-container');
        const progressBar = document.getElementById('progress-bar');
        const progressPercent = document.getElementById('progress-percent');

        progressContainer.classList.remove('hidden');
        this.updateProgress(percent);
    }

    updateProgress(percent) {
        const progressBar = document.getElementById('progress-bar');
        const progressPercent = document.getElementById('progress-percent');
        const progressText = document.getElementById('progress-text');

        progressBar.style.width = `${percent}%`;
        progressPercent.textContent = `${Math.round(percent)}%`;

        if (percent < 25) {
            progressText.textContent = 'Initializing...';
        } else if (percent < 50) {
            progressText.textContent = 'Processing prompt...';
        } else if (percent < 75) {
            progressText.textContent = 'Generating image...';
        } else if (percent < 100) {
            progressText.textContent = 'Finalizing...';
        } else {
            progressText.textContent = 'Complete!';
        }
    }

    hideProgress() {
        const progressContainer = document.getElementById('progress-container');
        progressContainer.classList.add('hidden');
    }

    // Results Display
    displayGeneratedImages(images) {
        const resultsSection = document.getElementById('results-section');
        const resultsGrid = document.getElementById('results-grid');
        const sampleSection = document.getElementById('sample-section');

        // Hide sample images
        sampleSection.classList.add('hidden');

        // Add new images to results
        images.forEach(image => {
            const imageElement = this.createImageElement(image);
            resultsGrid.appendChild(imageElement);
        });

        resultsSection.classList.remove('hidden');
        this.hideProgress();

        // Animate new images
        anime({
            targets: resultsGrid.children,
            opacity: [0, 1],
            translateY: [20, 0],
            delay: anime.stagger(100),
            duration: 600,
            easing: 'easeOutQuart'
        });
    }

    createImageElement(image) {
        const div = document.createElement('div');
        div.className = 'image-card glass-card relative';
        div.innerHTML = `
            <img src="${image.src}" alt="Generated Image" class="w-full h-full object-cover">
            <div class="absolute inset-0 bg-black bg-opacity-50 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center">
                <div class="text-center">
                    <h3 class="font-semibold mb-2 text-sm">${image.prompt.substring(0, 60)}...</h3>
                    <div class="flex space-x-2">
                        <button onclick="pantherAI.downloadImage('${image.src}')" class="bg-cyan-600 hover:bg-cyan-700 px-3 py-1 rounded text-xs">
                            Download
                        </button>
                        <button onclick="pantherAI.copyPrompt('${image.prompt}')" class="bg-gray-600 hover:bg-gray-700 px-3 py-1 rounded text-xs">
                            Copy Prompt
                        </button>
                    </div>
                </div>
            </div>
        `;
        return div;
    }

    // Image Management
    downloadImage(src) {
        const link = document.createElement('a');
        link.href = src;
        link.download = `panther-ai-${Date.now()}.jpg`;
        link.click();
        this.showNotification('Image downloaded successfully!', 'success');
    }

    downloadAllImages() {
        const resultsGrid = document.getElementById('results-grid');
        const images = resultsGrid.querySelectorAll('img');
        
        if (images.length === 0) {
            this.showNotification('No images to download', 'warning');
            return;
        }

        this.showNotification(`Downloading ${images.length} images...`, 'success');
        
        // Simulate ZIP download
        setTimeout(() => {
            this.showNotification('All images downloaded as ZIP!', 'success');
        }, 2000);
    }

    copyPrompt(prompt) {
        navigator.clipboard.writeText(prompt).then(() => {
            this.showNotification('Prompt copied to clipboard!', 'success');
        });
    }

    // Data Persistence
    saveGeneratedImages(images) {
        const existingImages = JSON.parse(localStorage.getItem('pantherai_images') || '[]');
        const updatedImages = [...existingImages, ...images];
        localStorage.setItem('pantherai_images', JSON.stringify(updatedImages));
        this.generatedImages = updatedImages;
    }

    loadGeneratedImages() {
        const saved = localStorage.getItem('pantherai_images');
        if (saved) {
            this.generatedImages = JSON.parse(saved);
        }
    }

    // Preferences
    loadPreferences() {
        Object.keys(this.preferences).forEach(key => {
            const saved = localStorage.getItem(`pantherai_pref_${key}`);
            if (saved !== null) {
                this.preferences[key] = saved === 'true';
            }
        });
    }

    // Animations
    initializeAnimations() {
        // Initialize Splitting.js for text animations
        if (typeof Splitting !== 'undefined') {
            Splitting();
        }

        // Initialize Typed.js for hero text
        if (typeof Typed !== 'undefined') {
            new Typed('#typed-text', {
                strings: [
                    'Transform your ideas into stunning visuals with AI',
                    'Create professional images in seconds',
                    'Unleash your creativity with advanced AI technology'
                ],
                typeSpeed: 50,
                backSpeed: 30,
                backDelay: 2000,
                loop: true
            });
        }

        // Reveal animations on scroll
        this.initializeScrollAnimations();
    }

    initializeScrollAnimations() {
        const revealElements = document.querySelectorAll('.reveal');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                }
            });
        }, { threshold: 0.1 });

        revealElements.forEach(el => observer.observe(el));
    }

    // Particle System
    initializeParticles() {
        if (typeof p5 !== 'undefined') {
            new p5((p) => {
                let particles = [];
                
                p.setup = () => {
                    const canvas = p.createCanvas(p.windowWidth, p.windowHeight);
                    canvas.parent('particles-container');
                    canvas.style('position', 'fixed');
                    canvas.style('top', '0');
                    canvas.style('left', '0');
                    canvas.style('z-index', '-1');
                    
                    // Create particles
                    for (let i = 0; i < 50; i++) {
                        particles.push({
                            x: p.random(p.width),
                            y: p.random(p.height),
                            vx: p.random(-0.5, 0.5),
                            vy: p.random(-0.5, 0.5),
                            size: p.random(2, 6),
                            opacity: p.random(0.1, 0.3)
                        });
                    }
                };
                
                p.draw = () => {
                    p.clear();
                    
                    particles.forEach(particle => {
                        // Update position
                        particle.x += particle.vx;
                        particle.y += particle.vy;
                        
                        // Wrap around edges
                        if (particle.x < 0) particle.x = p.width;
                        if (particle.x > p.width) particle.x = 0;
                        if (particle.y < 0) particle.y = p.height;
                        if (particle.y > p.height) particle.y = 0;
                        
                        // Draw particle
                        p.fill(6, 182, 212, particle.opacity * 255);
                        p.noStroke();
                        p.circle(particle.x, particle.y, particle.size);
                    });
                };
                
                p.windowResized = () => {
                    p.resizeCanvas(p.windowWidth, p.windowHeight);
                };
            });
        }
    }

    // Notifications
    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `fixed top-20 right-4 p-4 rounded-lg shadow-lg z-50 transform translate-x-full transition-transform duration-300 ${
            type === 'success' ? 'bg-emerald-600' : 
            type === 'error' ? 'bg-red-600' : 
            type === 'warning' ? 'bg-amber-600' : 'bg-cyan-600'
        } text-white`;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.classList.remove('translate-x-full');
        }, 100);
        
        // Animate out and remove
        setTimeout(() => {
            notification.classList.add('translate-x-full');
            setTimeout(() => {
                notification.remove();
            }, 300);
        }, 3000);
    }
}

// Initialize the application
let pantherAI;
document.addEventListener('DOMContentLoaded', () => {
    pantherAI = new PantherAI();
});

// Export for global access
window.pantherAI = pantherAI;