// Prosa Presentation JavaScript
class ProsaPresentation {
    constructor() {
        this.currentSlide = 0;
        this.totalSlides = 8;
        this.slides = document.querySelectorAll('.slide');
        this.indicators = document.querySelectorAll('.indicator');
        this.prevBtn = document.getElementById('prevBtn');
        this.nextBtn = document.getElementById('nextBtn');
        
        this.init();
    }
    
    init() {
        // Add event listeners
        this.prevBtn.addEventListener('click', () => this.previousSlide());
        this.nextBtn.addEventListener('click', () => this.nextSlide());
        
        // Add click handlers for indicators
        this.indicators.forEach((indicator, index) => {
            indicator.addEventListener('click', () => this.goToSlide(index));
        });
        
        // Add keyboard navigation
        document.addEventListener('keydown', (e) => this.handleKeyboard(e));
        
        // Initialize first slide
        this.updateSlide(0);
        this.updateNavigation();
    }
    
    nextSlide() {
        if (this.currentSlide < this.totalSlides - 1) {
            this.updateSlide(this.currentSlide + 1);
        }
    }
    
    previousSlide() {
        if (this.currentSlide > 0) {
            this.updateSlide(this.currentSlide - 1);
        }
    }
    
    goToSlide(slideIndex) {
        if (slideIndex >= 0 && slideIndex < this.totalSlides && slideIndex !== this.currentSlide) {
            this.updateSlide(slideIndex);
        }
    }
    
    updateSlide(newSlideIndex) {
        const prevSlideIndex = this.currentSlide;
        
        // Remove active class from current slide and indicator
        this.slides[prevSlideIndex].classList.remove('active');
        this.indicators[prevSlideIndex].classList.remove('active');
        
        // Add prev class to slides going backwards
        if (newSlideIndex < prevSlideIndex) {
            this.slides[prevSlideIndex].classList.add('prev');
        } else {
            this.slides[prevSlideIndex].classList.remove('prev');
        }
        
        // Update current slide index
        this.currentSlide = newSlideIndex;
        
        // Add active class to new slide and indicator
        this.slides[this.currentSlide].classList.add('active');
        this.indicators[this.currentSlide].classList.add('active');
        
        // Remove prev class from new active slide
        this.slides[this.currentSlide].classList.remove('prev');
        
        // Clean up prev classes after transition
        setTimeout(() => {
            this.slides.forEach(slide => {
                if (!slide.classList.contains('active')) {
                    slide.classList.remove('prev');
                }
            });
        }, 600);
        
        // Update navigation buttons
        this.updateNavigation();
        
        // Trigger slide-specific animations or effects
        this.triggerSlideEffects(this.currentSlide);
    }
    
    updateNavigation() {
        // Update previous button
        if (this.currentSlide === 0) {
            this.prevBtn.disabled = true;
            this.prevBtn.style.opacity = '0.4';
        } else {
            this.prevBtn.disabled = false;
            this.prevBtn.style.opacity = '1';
        }
        
        // Update next button
        if (this.currentSlide === this.totalSlides - 1) {
            this.nextBtn.disabled = true;
            this.nextBtn.style.opacity = '0.4';
        } else {
            this.nextBtn.disabled = false;
            this.nextBtn.style.opacity = '1';
        }
    }
    
    handleKeyboard(e) {
        switch (e.key) {
            case 'ArrowRight':
            case ' ': // Spacebar
                e.preventDefault();
                this.nextSlide();
                break;
            case 'ArrowLeft':
                e.preventDefault();
                this.previousSlide();
                break;
            case 'Home':
                e.preventDefault();
                this.goToSlide(0);
                break;
            case 'End':
                e.preventDefault();
                this.goToSlide(this.totalSlides - 1);
                break;
            default:
                // Check for number keys 1-8
                const num = parseInt(e.key);
                if (num >= 1 && num <= this.totalSlides) {
                    e.preventDefault();
                    this.goToSlide(num - 1);
                }
                break;
        }
    }
    
    triggerSlideEffects(slideIndex) {
        const currentSlideElement = this.slides[slideIndex];
        
        // Add specific effects based on slide content
        switch (slideIndex) {
            case 0:
                // Title slide - trigger glitch animation
                this.animateTitle(currentSlideElement);
                break;
            case 1:
                // Introduction - animate data stream
                this.animateDataStream(currentSlideElement);
                break;
            case 2:
                // Stories - animate story points
                this.animateStoryPoints(currentSlideElement);
                break;
            case 3:
                // Discovery - animate discovery items
                this.animateDiscoveryItems(currentSlideElement);
                break;
            case 4:
                // Objectives - animate objective items
                this.animateObjectives(currentSlideElement);
                break;
            case 5:
                // Dangers - animate danger items
                this.animateDangers(currentSlideElement);
                break;
            case 6:
                // Characters - animate character spotlight
                this.animateCharacter(currentSlideElement);
                break;
            case 7:
                // Conclusion - animate final message
                this.animateConclusion(currentSlideElement);
                break;
        }
    }
    
    animateTitle(slide) {
        const glitchText = slide.querySelector('.glitch-text');
        const prosaText = slide.querySelector('.prosa-text');
        const authorNames = slide.querySelectorAll('.author-name');
        
        // Restart glitch animation
        if (glitchText) {
            glitchText.style.animation = 'none';
            setTimeout(() => {
                glitchText.style.animation = 'glitch 3s infinite';
            }, 10);
        }
        
        // Pulse effect for Prosa text
        if (prosaText) {
            prosaText.style.transform = 'scale(1)';
            setTimeout(() => {
                prosaText.style.transition = 'transform 0.5s ease';
                prosaText.style.transform = 'scale(1.05)';
            }, 500);
        }
        
        // Stagger author name animations
        authorNames.forEach((name, index) => {
            name.style.opacity = '0';
            name.style.transform = 'translateY(20px)';
            setTimeout(() => {
                name.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                name.style.opacity = '1';
                name.style.transform = 'translateY(0)';
            }, 1000 + (index * 200));
        });
    }
    
    animateDataStream(slide) {
        const dataStream = slide.querySelector('.data-stream');
        if (dataStream) {
            dataStream.style.animation = 'none';
            setTimeout(() => {
                dataStream.style.animation = 'dataFlow 2s ease-in-out infinite';
            }, 10);
        }
    }
    
    animateStoryPoints(slide) {
        const storyPoints = slide.querySelectorAll('.story-point');
        storyPoints.forEach((point, index) => {
            point.style.opacity = '0';
            point.style.transform = 'translateX(-30px)';
            setTimeout(() => {
                point.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
                point.style.opacity = '1';
                point.style.transform = 'translateX(0)';
            }, 300 + (index * 150));
        });
    }
    
    animateDiscoveryItems(slide) {
        const discoveryItems = slide.querySelectorAll('.discovery-item');
        discoveryItems.forEach((item, index) => {
            item.style.opacity = '0';
            item.style.transform = 'translateY(30px) scale(0.9)';
            setTimeout(() => {
                item.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                item.style.opacity = '1';
                item.style.transform = 'translateY(0) scale(1)';
            }, 200 + (index * 200));
        });
    }
    
    animateObjectives(slide) {
        const objectiveItems = slide.querySelectorAll('.objective-item');
        objectiveItems.forEach((item, index) => {
            const number = item.querySelector('.objective-number');
            const text = item.querySelector('.objective-text');
            
            item.style.opacity = '0';
            item.style.transform = 'translateX(-50px)';
            
            setTimeout(() => {
                item.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
                item.style.opacity = '1';
                item.style.transform = 'translateX(0)';
                
                // Pulse the number
                if (number) {
                    setTimeout(() => {
                        number.style.transform = 'scale(1.2)';
                        setTimeout(() => {
                            number.style.transform = 'scale(1)';
                        }, 200);
                    }, 200);
                }
            }, 300 + (index * 150));
        });
    }
    
    animateDangers(slide) {
        const dangerItems = slide.querySelectorAll('.danger-item');
        dangerItems.forEach((item, index) => {
            item.style.opacity = '0';
            item.style.transform = 'translateY(20px)';
            item.style.filter = 'blur(5px)';
            
            setTimeout(() => {
                item.style.transition = 'opacity 0.5s ease, transform 0.5s ease, filter 0.5s ease';
                item.style.opacity = '1';
                item.style.transform = 'translateY(0)';
                item.style.filter = 'blur(0)';
            }, 200 + (index * 200));
        });
    }
    
    animateCharacter(slide) {
        const characterName = slide.querySelector('.character-name');
        const abilities = slide.querySelectorAll('.ability');
        
        if (characterName) {
            characterName.style.opacity = '0';
            characterName.style.transform = 'scale(0.8)';
            setTimeout(() => {
                characterName.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
                characterName.style.opacity = '1';
                characterName.style.transform = 'scale(1)';
            }, 200);
        }
        
        abilities.forEach((ability, index) => {
            ability.style.opacity = '0';
            ability.style.transform = 'translateX(-30px)';
            setTimeout(() => {
                ability.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
                ability.style.opacity = '1';
                ability.style.transform = 'translateX(0)';
            }, 800 + (index * 150));
        });
    }
    
    animateConclusion(slide) {
        const finalMessage = slide.querySelector('.final-message');
        const conclusionHighlight = slide.querySelector('.conclusion-highlight');
        
        if (conclusionHighlight) {
            conclusionHighlight.style.opacity = '0';
            conclusionHighlight.style.transform = 'translateY(30px)';
            setTimeout(() => {
                conclusionHighlight.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
                conclusionHighlight.style.opacity = '1';
                conclusionHighlight.style.transform = 'translateY(0)';
            }, 300);
        }
        
        if (finalMessage) {
            finalMessage.style.opacity = '0';
            finalMessage.style.transform = 'scale(0.5)';
            setTimeout(() => {
                finalMessage.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
                finalMessage.style.opacity = '1';
                finalMessage.style.transform = 'scale(1)';
                
                // Add typing effect to glitch text
                const glitchText = finalMessage.querySelector('.glitch-text');
                if (glitchText) {
                    setTimeout(() => {
                        glitchText.style.animation = 'glitch 2s infinite';
                    }, 500);
                }
            }, 1200);
        }
    }
    
    // Auto-play functionality (optional - can be enabled)
    startAutoPlay(interval = 10000) {
        this.autoPlayInterval = setInterval(() => {
            if (this.currentSlide < this.totalSlides - 1) {
                this.nextSlide();
            } else {
                this.stopAutoPlay();
            }
        }, interval);
    }
    
    stopAutoPlay() {
        if (this.autoPlayInterval) {
            clearInterval(this.autoPlayInterval);
            this.autoPlayInterval = null;
        }
    }
    
    // Touch/swipe support for mobile
    initTouchSupport() {
        let startX = 0;
        let endX = 0;
        
        document.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
        });
        
        document.addEventListener('touchend', (e) => {
            endX = e.changedTouches[0].clientX;
            this.handleSwipe(startX, endX);
        });
    }
    
    handleSwipe(startX, endX) {
        const threshold = 50; // Minimum swipe distance
        const diff = startX - endX;
        
        if (Math.abs(diff) > threshold) {
            if (diff > 0) {
                // Swiped left - next slide
                this.nextSlide();
            } else {
                // Swiped right - previous slide
                this.previousSlide();
            }
        }
    }
}

// Initialize presentation when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const presentation = new ProsaPresentation();
    
    // Enable touch support for mobile devices
    if ('ontouchstart' in window) {
        presentation.initTouchSupport();
    }
    
    // Optional: Auto-play for demo purposes (uncomment to enable)
    // presentation.startAutoPlay(8000);
    
    // Pause auto-play on user interaction
    document.addEventListener('click', () => {
        if (presentation.autoPlayInterval) {
            presentation.stopAutoPlay();
        }
    });
    
    document.addEventListener('keydown', () => {
        if (presentation.autoPlayInterval) {
            presentation.stopAutoPlay();
        }
    });
    
    // Add fullscreen support
    document.addEventListener('keydown', (e) => {
        if (e.key === 'f' || e.key === 'F11') {
            e.preventDefault();
            toggleFullscreen();
        }
        if (e.key === 'Escape') {
            if (document.fullscreenElement) {
                document.exitFullscreen();
            }
        }
    });
});

// Fullscreen functionality
function toggleFullscreen() {
    if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(err => {
            console.log('Error attempting to enable fullscreen:', err.message);
        });
    } else {
        document.exitFullscreen();
    }
}

// Add some visual feedback for interactions
document.addEventListener('DOMContentLoaded', () => {
    // Add ripple effect to buttons
    const buttons = document.querySelectorAll('.nav-btn, .indicator');
    
    buttons.forEach(button => {
        button.addEventListener('click', (e) => {
            const ripple = document.createElement('span');
            const rect = button.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');
            
            button.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
});

// Add ripple effect CSS dynamically
const rippleStyles = `
.ripple {
    position: absolute;
    border-radius: 50%;
    background: rgba(50, 184, 198, 0.4);
    transform: scale(0);
    animation: ripple-animation 0.6s linear;
    pointer-events: none;
}

@keyframes ripple-animation {
    to {
        transform: scale(4);
        opacity: 0;
    }
}
`;

const styleSheet = document.createElement('style');
styleSheet.textContent = rippleStyles;
document.head.appendChild(styleSheet);