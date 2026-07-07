document.addEventListener('DOMContentLoaded', () => {

    // --- Typing Animation ---
    const words = [
        "Computer Science Undergraduate",
        "Aspiring Software Developer",
        "Key Learner & Tech Enthusiast"
    ];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const typedTextSpan = document.getElementById('typed-text');
    const typingDelay = 100;
    const erasingDelay = 50;
    const newWordDelay = 2000; // Delay between words

    function type() {
        const currentWord = words[wordIndex];
        if (isDeleting) {
            typedTextSpan.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typedTextSpan.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
        }

        if (!isDeleting && charIndex === currentWord.length) {
            // Completed typing word
            isDeleting = true;
            setTimeout(type, newWordDelay);
        } else if (isDeleting && charIndex === 0) {
            // Completed deleting word
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            setTimeout(type, 500);
        } else {
            setTimeout(type, isDeleting ? erasingDelay : typingDelay);
        }
    }

    if (typedTextSpan) {
        setTimeout(type, 1000);
    }


    // --- Mobile Navigation Toggle ---
    const menuToggle = document.getElementById('menu-toggle');
    const navLinksContainer = document.getElementById('nav-links');
    const navLinks = document.querySelectorAll('.nav-links a');

    if (menuToggle && navLinksContainer) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            navLinksContainer.classList.toggle('active');
        });

        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('active');
                navLinksContainer.classList.remove('active');
            });
        });
    }


    // --- Header Background Transition on Scroll ---
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.background = "rgba(3, 0, 20, 0.85)";
            header.style.boxShadow = "0 10px 30px rgba(0, 0, 0, 0.3)";
        } else {
            header.style.background = "rgba(3, 0, 20, 0.6)";
            header.style.boxShadow = "none";
        }
    });


    // --- Active Link Highlight on Scroll & Reveal Animation ---
    const sections = document.querySelectorAll('section');
    const scrollRevealElements = document.querySelectorAll('.scroll-reveal');

    // Reveal options
    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, revealOptions);

    scrollRevealElements.forEach(el => revealObserver.observe(el));

    // Scroll active link detection
    window.addEventListener('scroll', () => {
        let currentSectionId = "";
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.clientHeight;
            if (window.pageYOffset >= sectionTop) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    });


    // --- Contact Form Handling & Submission Simulation ---
    const contactForm = document.getElementById('contactForm');
    const formFeedback = document.getElementById('form-feedback');
    const btnSubmit = document.getElementById('btn-submit');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Set loading state on button
            const originalBtnText = btnSubmit.textContent;
            btnSubmit.disabled = true;
            btnSubmit.textContent = "Sending Message...";
            formFeedback.className = "form-message";
            formFeedback.style.display = "none";

            // Simulate Network Latency
            setTimeout(() => {
                const name = document.getElementById('form-name').value.trim();
                const email = document.getElementById('form-email').value.trim();
                const message = document.getElementById('form-message').value.trim();

                if (name && email && message) {
                    // Success Simulation
                    formFeedback.textContent = `Thank you, ${name}! Your message has been sent successfully.`;
                    formFeedback.classList.add('success');
                    contactForm.reset();
                } else {
                    // Failure Simulation
                    formFeedback.textContent = "Oops! Something went wrong. Please check all fields and try again.";
                    formFeedback.classList.add('error');
                }

                btnSubmit.disabled = false;
                btnSubmit.textContent = originalBtnText;
            }, 1500);
        });
    }
});
