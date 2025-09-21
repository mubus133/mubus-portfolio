// Initialize particles.js
document.addEventListener('DOMContentLoaded', function() {
    const loader = document.getElementById('loader');

    if (document.body.classList.contains('dark-mode')) {
        loader.classList.add('dark-mode');
    }
    
    window.addEventListener('load', function() {
        setTimeout(function() {
            document.body.classList.add('loaded');
        }, 5000);
    });
    
    particlesJS('particles-js', {
        particles: {
            number: { value: 80, density: { enable: true, value_area: 800 } },
            color: { value: "#5e3bee" },
            shape: { type: "circle" },
            opacity: { value: 0.5, random: true },
            size: { value: 3, random: true },
            line_linked: {
                enable: true,
                distance: 150,
                color: "#5e3bee",
                opacity: 0.4,
                width: 1
            },
            move: {
                enable: true,
                speed: 2,
                direction: "none",
                random: true,
                straight: false,
                out_mode: "out",
                bounce: false
            }
        },
        interactivity: {
            detect_on: "canvas",
            events: {
                onhover: { enable: true, mode: "repulse" },
                onclick: { enable: true, mode: "push" },
                resize: true
            }
        },
        retina_detect: true
    });
});

// Theme Toggle Functionality
const themeToggle = document.getElementById('themeToggle');
const themeIcon = themeToggle.querySelector('i');

// Check for saved theme preference or respect OS preference
if (localStorage.getItem('theme') === 'dark' || 
    (window.matchMedia('(prefers-color-scheme: dark)').matches && !localStorage.getItem('theme'))) {
    document.body.classList.add('dark-mode');
    themeIcon.classList.remove('fa-moon');
    themeIcon.classList.add('fa-sun');
}

themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    
    if (document.body.classList.contains('dark-mode')) {
        localStorage.setItem('theme', 'dark');
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
    } else {
        localStorage.setItem('theme', 'light');
        themeIcon.classList.remove('fa-sun');
        themeIcon.classList.add('fa-moon');
    }
});

// Sticky Navigation
window.addEventListener('scroll', () => {
    const nav = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        nav.classList.add('shadow');
    } else {
        nav.classList.remove('shadow');
    }
});

// Smooth Scrolling for Navigation Links
document.querySelectorAll('a.nav-link, .footer-link').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        window.scrollTo({
            top: targetSection.offsetTop - 70,
            behavior: 'smooth'
        });
        
        // Update active nav link
        document.querySelectorAll('.nav-link').forEach(navLink => {
            navLink.classList.remove('active');
        });
        this.classList.add('active');
        
        // Close mobile menu when a link is clicked
        const navbarToggler = document.querySelector('.navbar-toggler');
        const navbarNav = document.querySelector('.navbar-collapse');
        if (navbarNav.classList.contains('show')) {
            navbarToggler.click();
        }
    });
});

// Scroll to Top Button
const scrollTopBtn = document.getElementById('scrollTop');

window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        scrollTopBtn.classList.add('active');
    } else {
        scrollTopBtn.classList.remove('active');
    }
});

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Typing Animation
const typingText = document.getElementById('typing-text');
const phrases = ['Full Stack Developer', 'Python Developer', 'Web Designer', 'Problem Solver'];
let phraseIndex = 0;
let letterIndex = 0;
let currentPhrase = '';
let isDeleting = false;
let isEnd = false;

function type() {
    isEnd = false;
    
    if (!isDeleting && letterIndex <= phrases[phraseIndex].length) {
        currentPhrase = phrases[phraseIndex].substring(0, letterIndex);
        typingText.textContent = currentPhrase;
        letterIndex += 1;
    }

    if (isDeleting && letterIndex >= 0) {
        currentPhrase = phrases[phraseIndex].substring(0, letterIndex);
        typingText.textContent = currentPhrase;
        letterIndex -= 1;
    }

    if (letterIndex === phrases[phraseIndex].length + 1) {
        isEnd = true;
        isDeleting = true;
    }

    if (isDeleting && letterIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
    }

    const speedUp = Math.random() * (80 - 50) + 50;
    const normalSpeed = Math.random() * (300 - 200) + 200;
    const time = isEnd ? 2000 : isDeleting ? speedUp : normalSpeed;

    setTimeout(type, time);
}

// Start typing animation
type();

// Animate Skill Bars on Scroll
function animateSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');
    
    skillBars.forEach(bar => {
        const position = bar.getBoundingClientRect().top;
        const screenPosition = window.innerHeight / 1.3;
        
        if (position < screenPosition) {
            const width = bar.getAttribute('data-width');
            bar.style.width = width;
            bar.style.animation = 'progress 1.5s ease-in-out';
        }
    });
}

window.addEventListener('scroll', animateSkillBars);
// Initial check in case elements are already in view
animateSkillBars();

// Animate Timeline Items on Scroll
function animateTimeline() {
    const timelineItems = document.querySelectorAll('.timeline-item');
    
    timelineItems.forEach(item => {
        const position = item.getBoundingClientRect().top;
        const screenPosition = window.innerHeight / 1.3;
        
        if (position < screenPosition) {
            item.classList.add('visible');
        }
    });
}

window.addEventListener('scroll', animateTimeline);
// Initial check in case elements are already in view
animateTimeline();

// Form Validation with Real-time Feedback
const contactForm = document.getElementById('contactForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');
const nameError = document.getElementById('name-error');
const emailError = document.getElementById('email-error');
const messageError = document.getElementById('message-error');

// Real-time validation
nameInput.addEventListener('input', () => {
    if (nameInput.value.trim() === '') {
        nameError.style.display = 'block';
    } else {
        nameError.style.display = 'none';
    }
});

emailInput.addEventListener('input', () => {
    if (!isValidEmail(emailInput.value)) {
        emailError.style.display = 'block';
    } else {
        emailError.style.display = 'none';
    }
});

messageInput.addEventListener('input', () => {
    if (messageInput.value.trim() === '') {
        messageError.style.display = 'block';
    } else {
        messageError.style.display = 'none';
    }
});

contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    let isValid = true;
    
    if (nameInput.value.trim() === '') {
        nameError.style.display = 'block';
        isValid = false;
    } else {
        nameError.style.display = 'none';
    }
    
    if (!isValidEmail(emailInput.value)) {
        emailError.style.display = 'block';
        isValid = false;
    } else {
        emailError.style.display = 'none';
    }
    
    if (messageInput.value.trim() === '') {
        messageError.style.display = 'block';
        isValid = false;
    } else {
        messageError.style.display = 'none';
    }
    
    if (isValid) {
        // Form is valid, you would normally send the data to a server here
        alert('Thank you for your message! I will get back to you soon.');
        this.reset();
    }
});

function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Interactive Project Cards
const projectCards = document.querySelectorAll('.project-card');

projectCards.forEach(card => {
    card.addEventListener('mousemove', function(e) {
        const x = e.offsetX;
        const y = e.offsetY;
        const rotateY = (-1/5 * x + 20);
        const rotateX = (4/30 * y - 20);
        
        this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
    });
});

// Update active nav link on scroll
window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let currentSection = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (pageYOffset >= sectionTop - 100) {
            currentSection = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + currentSection) {
            link.classList.add('active');
        }
    });
});

// Chatbot functionality - CORRECTED (moved outside scroll event)
function initChatbot() {
    // Get elements
    const chatbotToggle = document.getElementById('chatbotToggle');
    const chatbotWindow = document.getElementById('chatbotWindow');
    const chatbotClose = document.getElementById('chatbotClose');
    const chatbotMessages = document.getElementById('chatbotMessages');
    const chatbotInput = document.getElementById('chatbotInput');
    const chatbotSend = document.getElementById('chatbotSend');
    
    // Toggle chatbot window
    chatbotToggle.addEventListener('click', function() {
        if (chatbotWindow.style.display === 'flex') {
            chatbotWindow.style.display = 'none';
        } else {
            chatbotWindow.style.display = 'flex';
            // Apply dark mode if needed
            if (document.body.classList.contains('dark-mode')) {
                chatbotWindow.classList.add('dark-mode');
            } else {
                chatbotWindow.classList.remove('dark-mode');
            }
        }
    });
    
    // Close chatbot window
    chatbotClose.addEventListener('click', function() {
        chatbotWindow.style.display = 'none';
    });
    
    // Send message on button click
    chatbotSend.addEventListener('click', sendMessage);
    
    // Send message on Enter key
    chatbotInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });
    
    // Add click event to suggestion chips
    document.querySelectorAll('.chip').forEach(chip => {
        chip.addEventListener('click', function() {
            const message = this.getAttribute('data-message');
            addUserMessage(message);
            setTimeout(() => generateBotResponse(message), 500);
        });
    });
    
    function sendMessage() {
        const message = chatbotInput.value.trim();
        if (message) {
            addUserMessage(message);
            chatbotInput.value = '';
            setTimeout(() => generateBotResponse(message), 500);
        }
    }
    
    function addUserMessage(message) {
        const messageElement = document.createElement('div');
        messageElement.classList.add('message', 'user-message');
        messageElement.textContent = message;
        chatbotMessages.appendChild(messageElement);
        scrollToBottom();
    }
    
    function addBotMessage(message) {
        const messageElement = document.createElement('div');
        messageElement.classList.add('message', 'bot-message');
        messageElement.innerHTML = message;
        chatbotMessages.appendChild(messageElement);
        scrollToBottom();
    }
    
    function showTypingIndicator() {
        const typingElement = document.createElement('div');
        typingElement.classList.add('typing-indicator');
        typingElement.id = 'typingIndicator';
        typingElement.innerHTML = `
            <span>Typing</span>
            <div class="typing-dot"></div>
            <div class="typing-dot"></div>
            <div class="typing-dot"></div>
        `;
        chatbotMessages.appendChild(typingElement);
        scrollToBottom();
    }
    
    function hideTypingIndicator() {
        const typingElement = document.getElementById('typingIndicator');
        if (typingElement) {
            typingElement.remove();
        }
    }
    
    function scrollToBottom() {
        chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
    }
    
    function generateBotResponse(userMessage) {
        showTypingIndicator();
        
        // Simulate typing delay
        setTimeout(() => {
            hideTypingIndicator();
            
            userMessage = userMessage.toLowerCase();
            
            if (userMessage.includes('hello') || userMessage.includes('hi') || userMessage.includes('hey')) {
                addBotMessage("Hello there! 😊 How can I help you today?");
            } 
            else if (userMessage.includes('service') || userMessage.includes('offer') || userMessage.includes('do')) {
                addBotMessage("I offer the following services:<br><br>" +
                    "• <strong>Web Development</strong> - Custom websites and web applications<br>" +
                    "• <strong>Frontend Development</strong> - Responsive and interactive UIs<br>" +
                    "• <strong>Backend Development</strong> - Server-side programming and APIs<br>" +
                    "• <strong>Full Stack Development</strong> - End-to-end web solutions<br>" +
                    "• <strong>UI/UX Design</strong> - User-friendly interface designs<br><br>" +
                    "Which of these services are you interested in?");
            }
            else if (userMessage.includes('buy') || userMessage.includes('purchase') || userMessage.includes('order')) {
                addBotMessage("Great! I'd be happy to help you. Here's what I offer:<br><br>" +
                    "• <strong>Website Development</strong> - Starting at $500<br>" +
                    "• <strong>Web Application</strong> - Starting at $1,200<br>" +
                    "• <strong>UI/UX Design</strong> - Starting at $300<br>" +
                    "• <strong>Frontend Development</strong> - Starting at $400<br>" +
                    "• <strong>Backend Development</strong> - Starting at $600<br><br>" +
                    "Which service are you interested in purchasing?");
            }
            else if (userMessage.includes('contact') || userMessage.includes('number') || userMessage.includes('whatsapp')) {
                addBotMessage("You can contact me directly on WhatsApp for more information or to discuss your project:<br><br>" +
                    "<a href='https://wa.me/2347068181103' style='color: #5e3bee; text-decoration: none; font-weight: bold;' target='_blank'>" +
                    "<i class='fab fa-whatsapp'></i> Message me on WhatsApp</a><br><br>" +
                    "I'll be happy to answer any questions you have! 💬");
            }
            else if (userMessage.includes('thank')) {
                addBotMessage("You're welcome! 😊 Let me know if there's anything else I can help with.");
            }
            else {
                addBotMessage("I'm not sure I understand. Could you please rephrase?<br>" +
                    "You can ask me about services, purchasing, or contact information.");
            }
            
            // Add suggestion chips after bot response
            const chipsHtml = `
                <div class="suggestion-chips">
                    <div class="chip" data-message="Tell me about your services">Services</div>
                    <div class="chip" data-message="I want to buy a website">Buy Website</div>
                    <div class="chip" data-message="How can I contact you?">Contact</div>
                </div>
            `;
            chatbotMessages.innerHTML += chipsHtml;
            
            // Reattach event listeners to new chips
            document.querySelectorAll('.chip').forEach(chip => {
                chip.addEventListener('click', function() {
                    const message = this.getAttribute('data-message');
                    addUserMessage(message);
                    setTimeout(() => generateBotResponse(message), 500);
                });
            });
        }, 1500);
    }
}

// Initialize chatbot when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initChatbot();
});