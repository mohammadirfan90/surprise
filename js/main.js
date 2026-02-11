document.addEventListener('DOMContentLoaded', () => {
    const startBtn = document.getElementById('start-btn');
    const landing = document.getElementById('landing');
    const mainContent = document.getElementById('main-content');
    const messageEl = document.getElementById('message');
    const slideshowContainer = document.getElementById('slideshow-container');
    const slidesEl = document.getElementById('slides');
    const clickSound = document.getElementById('click-sound');
    const bgAnimation = document.getElementById('bg-animation');

    const message = "You are my sunflower 🌻";
    const images = [
        '../assets/images/1.jpg', // Sunflower field
        '../assets/images/2.jpg', // Close up sunflower
        '../assets/images/3.jpg', // Sunflower sunflower
        '../assets/images/4.jpg'  // Heart bokeh or similar
    ];

    let currentSlide = 0;

    // --- Floating Background Elements ---
    function createFloatingElement() {
        const elements = ['🌻', '❤️', '✨', '🌸'];
        const el = document.createElement('div');
        el.className = 'floating';
        el.innerText = elements[Math.floor(Math.random() * elements.length)];

        const size = Math.random() * 20 + 20;
        const left = Math.random() * 100;
        const duration = Math.random() * 10 + 10;
        const delay = Math.random() * 5;

        el.style.fontSize = `${size}px`;
        el.style.left = `${left}%`;
        el.style.animationDuration = `${duration}s`;
        el.style.animationDelay = `-${delay}s`;

        bgAnimation.appendChild(el);

        // Remove element after animation ends
        setTimeout(() => {
            el.remove();
        }, (duration + delay) * 1000);
    }

    // Initial background elements
    for (let i = 0; i < 15; i++) {
        createFloatingElement();
    }
    // Keep adding them
    setInterval(createFloatingElement, 2000);

    // --- Start Interaction ---
    startBtn.addEventListener('click', () => {
        // Play sound
        clickSound.play().catch(e => console.log("Audio play blocked", e));

        // Transition landing screen
        landing.classList.add('fade-out');
        setTimeout(() => {
            landing.classList.add('hidden');
            startExperience();
        }, 500);
    });

    function startExperience() {
        mainContent.classList.remove('hidden');
        document.body.style.background = "linear-gradient(135deg, #fff9c4 0%, #fff176 100%)";

        typeWriter(message, 0, () => {
            setTimeout(showSlideshow, 1000);
        });
    }

    // --- Typewriter Effect ---
    function typeWriter(text, i, callback) {
        if (i < text.length) {
            messageEl.innerHTML = text.substring(0, i + 1);
            setTimeout(() => typeWriter(text, i + 1, callback), 100);
        } else {
            messageEl.classList.remove('typewriter-cursor');
            if (callback) callback();
        }
    }

    // --- Slideshow Logic ---
    function showSlideshow() {
        slideshowContainer.classList.remove('hidden');
        setTimeout(() => {
            slideshowContainer.classList.remove('opacity-0');
        }, 100);

        // Inject initial slides
        images.forEach((img, index) => {
            const slide = document.createElement('div');
            slide.className = `absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === 0 ? 'opacity-100' : 'opacity-0'}`;
            slide.innerHTML = `<img src="${img}" class="w-full h-full object-cover" alt="Sunflower for Maria">`;
            slidesEl.appendChild(slide);
        });

        startSlideshow();
    }

    function startSlideshow() {
        const slides = slidesEl.children;

        setInterval(() => {
            slides[currentSlide].classList.remove('opacity-100', 'ken-burns');
            slides[currentSlide].classList.add('opacity-0');

            currentSlide = (currentSlide + 1) % slides.length;

            slides[currentSlide].classList.remove('opacity-0');
            slides[currentSlide].classList.add('opacity-100', 'ken-burns');
        }, 3000);

        // Initial ken burns for first slide
        slides[0].classList.add('ken-burns');
    }

    // --- Easter Egg ---
    // Double click the sunflower/emoji for a hidden message
    messageEl.addEventListener('dblclick', (e) => {
        if (e.target.innerHTML.includes('🌻')) {
            console.log("Easter egg triggered!");
            // Reveal placeholder message
            const secret = document.createElement('div');
            secret.className = 'fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white p-8 rounded-2xl shadow-2xl z-50 text-center fade-in';
            secret.innerHTML = `
                <h3 class="romantic-font text-3xl text-pink-600 mb-4">You found the secret!</h3>
                <p class="text-gray-700">Maria, you're the most beautiful flower in the garden of my life. ❤️</p>
                <button id="close-secret" class="mt-6 px-4 py-2 bg-pink-100 text-pink-600 rounded-lg">Close</button>
            `;
            document.body.appendChild(secret);

            document.getElementById('close-secret').addEventListener('click', () => {
                secret.classList.add('fade-out');
                setTimeout(() => secret.remove(), 500);
            });
        }
    });

});
