// Основной код
document.addEventListener('DOMContentLoaded', function() {
    // Прелоадер
    setTimeout(() => {
        const preloader = document.getElementById('preloader');
        const content = document.getElementById('content');
        
        if (preloader && content) {
            preloader.style.opacity = '0';
            content.classList.add('content-loaded');
            
            setTimeout(() => {
                preloader.style.display = 'none';
            }, 800);
        }
    }, 2000);
    
    // Навигация
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    // Счетчики
    setTimeout(() => {
        const counters = document.querySelectorAll('.stat-number');
        
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-target'));
            let current = 0;
            const duration = 2000;
            const steps = 60;
            const increment = target / steps;
            const stepTime = duration / steps;
            
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    counter.textContent = target === 1250000 ? '1 250 000' : 
                                       target === 500000 ? '500 000' : 
                                       target.toString();
                    clearInterval(timer);
                } else {
                    counter.textContent = target === 1250000 ? Math.floor(current / 1000) + ' 000' :
                                       target === 500000 ? Math.floor(current / 1000) + ' 000' :
                                       Math.floor(current).toString();
                }
            }, stepTime);
        });
    }, 2000);
    
    // Видео
    const video = document.getElementById('bgVideo');
    if (video) {
        video.play().catch(function(error) {
            console.log('Автовоспроизведение заблокировано');
        });
    }
    
    // Кнопки
    const listenBtn = document.getElementById('listenBtn');
    const tourBtn = document.getElementById('tourBtn');
    
    
    
    if (tourBtn) {
        tourBtn.addEventListener('click', function() {
     
        });
    }
});

// Модальное окно
function initModal() {
    const modal = document.getElementById('registerModal');
    if (!modal) return;
    
    const closeModal = document.querySelector('.close-modal');
    const registerForm = document.querySelector('.register-form');
    
    // Авто-открытие через 10 сек
    setTimeout(() => {
        if (!localStorage.getItem('modalClosed')) {
            openModal();
        }
    }, 10000);
    
    // Закрытие
    closeModal.addEventListener('click', closeModalFunction);
    
    // Клик вне модалки
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModalFunction();
    });
    
    // ESC
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModalFunction();
        }
    });
    
    // Форма
    registerForm.addEventListener('submit', handleFormSubmit);
}

function openModal() {
    const modal = document.getElementById('registerModal');
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModalFunction() {
    const modal = document.getElementById('registerModal');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
    localStorage.setItem('modalClosed', 'true');
}

function handleFormSubmit(e) {
    e.preventDefault();
    const form = e.target;
    
    if (validateForm(form)) {
        submitForm(form);
    }
}

function validateForm(form) {
    let isValid = true;
    const inputs = form.querySelectorAll('input[required]');
    
    inputs.forEach(input => {
        if (!input.value.trim()) {
            showError(input, 'This field is required');
            isValid = false;
        } else if (input.type === 'email' && !isValidEmail(input.value)) {
            showError(input, 'Please enter a valid email');
            isValid = false;
        } else {
            clearError(input);
        }
    });
    
    return isValid;
}

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function showError(element, message) {
    element.style.borderColor = '#ff0000';
    clearError(element);
    
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.textContent = message;
    element.parentNode.appendChild(errorDiv);
}

function clearError(element) {
    element.style.borderColor = '';
    const errorMsg = element.parentNode.querySelector('.error-message');
    if (errorMsg) errorMsg.remove();
}

function submitForm(form) {
    const submitBtn = form.querySelector('.register-btn');
    const originalText = submitBtn.textContent;
    
    submitBtn.textContent = 'JOINING...';
    submitBtn.disabled = true;
    
    setTimeout(() => {
        showSuccessMessage('🎵 Welcome to Great Chaos!');
        closeModalFunction();
        form.reset();
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }, 2000);
}

function showSuccessMessage(message) {
    const successMsg = document.createElement('div');
    successMsg.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #8b0000;
        color: white;
        padding: 1rem 2rem;
        border-radius: 8px;
        z-index: 1001;
        font-weight: bold;
    `;
    successMsg.textContent = message;
    
    document.body.appendChild(successMsg);
    setTimeout(() => successMsg.remove(), 5000);
}


function openRegisterModal() {
    const modal = document.getElementById('registerModal');
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}


window.addEventListener('load', initModal); 

document.addEventListener('DOMContentLoaded', () => {
  

    const videoBg = document.getElementById('bgVideo');
    const changeVibeBtn = document.getElementById('changeVibeBtn');

    
    const videoSources = [
        './docs/img/Ken Carson - ss (Official Audio).mp4', //  (Vibe 1: Chaos)
        './docs/img/Ken Carson - margiela (Official Music Video) (1).mp4', 
    ];

    let currentVibeIndex = 0;

    if (changeVibeBtn && videoBg) {
        changeVibeBtn.addEventListener('click', () => {
          
            currentVibeIndex = (currentVibeIndex + 1) % videoSources.length;
            
           
            const newVideoSource = videoSources[currentVibeIndex];
            
           
            videoBg.src = newVideoSource;
            
          
            videoBg.load();
            videoBg.play().catch(error => {
                console.error("Autoplay failed:", error);
             
            });
            
            
            if (currentVibeIndex === 0) {
                changeVibeBtn.textContent = 'CHANGE VIBE (CHAOS)';
            } else if (currentVibeIndex === 1) {
                changeVibeBtn.textContent = 'CHANGE VIBE (DARK)';
            } else {
                 changeVibeBtn.textContent = 'CHANGE VIBE';
            }
        });
    }

  
});
document.addEventListener('DOMContentLoaded', () => {
    const videoBg = document.getElementById('bgVideo');
    const changeVibeBtn = document.getElementById('changeVibeBtn');

    // Только 2 режима
    const vibes = [
        {
            name: "CHAOS",
            video: "./docs/img/Ken Carson - ss (Official Audio).mp4",
            textColor: "#e0e0e0",
            titleColor: "#e0e0e0",
            buttonBorder: "#8b0000",
            buttonText: "#8b0000",
            buttonBg: "rgba(139, 0, 0, 0.2)",
            buttonHoverBg: "#8b0000",
            buttonHoverText: "#000"
        },
        {
            name: "DARK",
            video: "./docs/img/Ken Carson - margiela (Official Music Video) (1).mp4",
            textColor: "#bd4646ff",
            titleColor: "#c42626ff",
            buttonBorder: "#4e2424ff",
            buttonText: "#111111ff",
            buttonBg: "rgba(255, 20, 20, 0.1)",
            buttonHoverBg: "#000000ff",
            buttonHoverText: "#381313ff"
        }
    ];

    let currentVibe = 0;

    function applyVibe(index) {
        const vibe = vibes[index];

        // Меняем видео
        videoBg.src = vibe.video;
        videoBg.load();
        videoBg.play().catch(() => {});

        // Цвет текста и заголовков
        document.documentElement.style.setProperty('"#afaf"', vibe.textColor);
        document.documentElement.style.setProperty('--title-color', vibe.titleColor);

        // Меняем кнопки
        const allButtons = document.querySelectorAll('.cta-btn, .vibe-btn');
        allButtons.forEach(btn => {
            btn.style.borderColor = vibe.buttonBorder;
            btn.style.color = vibe.buttonText;
            btn.style.background = vibe.buttonBg;

            btn.onmouseenter = () => {
                btn.style.background = vibe.buttonHoverBg;
                btn.style.color = vibe.buttonHoverText;
            };
            btn.onmouseleave = () => {
                btn.style.background = vibe.buttonBg;
                btn.style.color = vibe.buttonText;
            };
        });

        // Текст кнопки
        changeVibeBtn.textContent = `CHANGE VIBE (${vibe.name})`;
    }

    // Авто-установка по времени
    function setVibeByTime() {
        const hour = new Date().getHours();

        if (hour >= 8 && hour < 20) {
            currentVibe = 0; // CHAOS
        } else {
            currentVibe = 1; // DARK
        }

        applyVibe(currentVibe);
    }

    setVibeByTime(); // запускаем при открытии сайта

    // Переключение по кнопке
    changeVibeBtn.addEventListener('click', () => {
        currentVibe = (currentVibe + 1) % vibes.length;
        applyVibe(currentVibe);
    });
});
