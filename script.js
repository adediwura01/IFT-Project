
document.addEventListener('DOMContentLoaded', () => {
    initScrollSpy();
    initRevealAnimation();
});

function initScrollSpy() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('header nav ul li a');

    window.addEventListener('scroll', () => {
        let currentSectionId = '';
        const scrollPosition = window.scrollY + 160; // Offset accounts for fixed header heights

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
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
}

function initRevealAnimation() {
    const revealElements = document.querySelectorAll('.reveal');

    const observerOptions = {
        root: null, 
        threshold: 0.12, 
        rootMargin: '0px 0px -40px 0px' 
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); 
            }
        });
    }, observerOptions);

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });
}


function submitForm(event) {
    event.preventDefault(); 
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');
    
    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('emailError');
    const messageError = document.getElementById('messageError');
    const successMsg = document.getElementById('successMsg');

    let isValid = true;
    nameError.textContent = '';
    emailError.textContent = '';
    messageError.textContent = '';
    successMsg.style.display = 'none';

    if (!nameInput.value.trim()) {
        nameError.textContent = 'Please enter your full name.';
        isValid = false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailInput.value.trim()) {
        emailError.textContent = 'Please enter your email address.';
        isValid = false;
    } else if (!emailRegex.test(emailInput.value.trim())) {
        emailError.textContent = 'Please enter a valid email address.';
        isValid = false;
    }

    if (!messageInput.value.trim()) {
        messageError.textContent = 'Please write a message before sending.';
        isValid = false;
    }

    if (isValid) {
        console.log('Sending payload securely:', {
            name: nameInput.value.trim(),
            email: emailInput.value.trim(),
            subject: document.getElementById('subject').value.trim(),
            message: messageInput.value.trim()
        });

        successMsg.style.display = 'block';
        document.getElementById('contactForm').reset();
    }
}

function toggleFaq(element) {
    const currentItem = element.parentElement;
    const allItems = document.querySelectorAll('.faq-item');
    
    allItems.forEach(item => {
        if (item !== currentItem) {
            item.classList.remove('open');
        }
    });


    currentItem.classList.toggle('open');
}