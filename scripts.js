/* ============================================================
   PARIPOORANA G — Portfolio JavaScript
   ============================================================ */

// ---- Loader ----
window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    setTimeout(() => {
        loader.classList.add('hidden');
        document.body.style.overflow = 'visible';
        initRevealAnimations();
    }, 1900);
});
document.body.style.overflow = 'hidden';

// ---- Custom Cursor ----
const cursor = document.getElementById('cursor');
const cursorFollower = document.getElementById('cursorFollower');
let mouseX = 0, mouseY = 0, followX = 0, followY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    if (cursor) {
        cursor.style.left = mouseX + 'px';
        cursor.style.top = mouseY + 'px';
    }
});

function animateCursorFollower() {
    followX += (mouseX - followX) * 0.12;
    followY += (mouseY - followY) * 0.12;
    if (cursorFollower) {
        cursorFollower.style.left = followX + 'px';
        cursorFollower.style.top = followY + 'px';
    }
    requestAnimationFrame(animateCursorFollower);
}
animateCursorFollower();

// Cursor scale on hover
document.querySelectorAll('a, button, .project-card, .achievement-card, .timeline-card').forEach(el => {
    el.addEventListener('mouseenter', () => {
        if (cursor) cursor.style.transform = 'translate(-50%,-50%) scale(2)';
        if (cursorFollower) cursorFollower.style.transform = 'translate(-50%,-50%) scale(1.5)';
    });
    el.addEventListener('mouseleave', () => {
        if (cursor) cursor.style.transform = 'translate(-50%,-50%) scale(1)';
        if (cursorFollower) cursorFollower.style.transform = 'translate(-50%,-50%) scale(1)';
    });
});

// ---- Navbar ----
const navbar = document.getElementById('navbar');
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
});

document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Active nav link on scroll
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        if (window.scrollY >= sectionTop) {
            current = section.getAttribute('id');
        }
    });
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// ---- Smooth Scroll ----
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            const headerHeight = navbar.offsetHeight;
            const targetPosition = targetElement.offsetTop - headerHeight;
            window.scrollTo({ top: targetPosition, behavior: 'smooth' });
        }
    });
});

// ---- Reveal Animations with Intersection Observer ----
function initRevealAnimations() {
    const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                const siblings = entry.target.parentElement.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
                let delay = 0;
                siblings.forEach((sib, idx) => {
                    if (sib === entry.target) delay = idx * 120;
                });
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, delay);
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -60px 0px'
    });
    revealElements.forEach(el => observer.observe(el));
}

// ---- Skills Bars ----
const skillBarsAnimated = { done: false };
const skillsSection = document.getElementById('skills');
const skillsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !skillBarsAnimated.done) {
            skillBarsAnimated.done = true;
            document.querySelectorAll('.skill-level').forEach((bar, i) => {
                const level = bar.getAttribute('data-level');
                bar.style.width = '0';
                bar.style.transition = `width 1.4s cubic-bezier(0.4,0,0.2,1) ${i * 120}ms`;
                requestAnimationFrame(() => {
                    setTimeout(() => { bar.style.width = `${level}%`; }, 50);
                });
            });
        }
    });
}, { threshold: 0.3 });
if (skillsSection) skillsObserver.observe(skillsSection);

// ---- Back to Top ----
const backToTop = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
        backToTop.classList.add('visible');
    } else {
        backToTop.classList.remove('visible');
    }
});
backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ---- Footer Year ----
const currentYear = document.getElementById('current-year');
if (currentYear) currentYear.textContent = new Date().getFullYear();

// ---- Copy Email on Click ----
const emailEl = document.querySelector('.email-address');
if (emailEl) {
    emailEl.addEventListener('click', (e) => {
        e.preventDefault();
        const email = 'paripooranagurunathan@gmail.com';
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(email).then(() => {
                showEmailCopied(emailEl);
            }).catch(() => fallbackCopy(emailEl, email));
        } else {
            fallbackCopy(emailEl, email);
        }
    });
    emailEl.title = 'Click to copy email address';
    emailEl.style.cursor = 'pointer';
}

function showEmailCopied(el) {
    const original = el.textContent;
    el.textContent = '✓ Copied to clipboard!';
    el.style.color = '#C9A84C';
    setTimeout(() => {
        el.textContent = original;
        el.style.color = '';
    }, 2500);
}

function fallbackCopy(el, email) {
    const input = document.createElement('input');
    input.value = email;
    input.style.position = 'absolute';
    input.style.left = '-9999px';
    document.body.appendChild(input);
    input.select();
    try { document.execCommand('copy'); showEmailCopied(el); } catch(e) {}
    document.body.removeChild(input);
}

// ---- Contact Form — Real Formspree Integration ----
/*
    HOW TO SET UP IN 3 STEPS:
    1. Go to https://formspree.io → Sign up FREE with your Gmail
    2. Create a new form → Copy your unique form ID (e.g. "xyzabcde")
    3. Replace "YOUR_FORM_ID" on the line below with your actual ID
    After this, every message from the form will arrive in your Gmail instantly!
*/
const FORMSPREE_ID = 'mreokllg'; // <-- Replace this with your Formspree form ID

if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const btn = contactForm.querySelector('button[type="submit"]');
        const originalHTML = btn.innerHTML;
        btn.disabled = true;
        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';

        const formData = new FormData(contactForm);

        try {
            const response = await fetch('https://formspree.io/f/mreokllg', {
                method: 'POST',
                body: formData,
                headers: { 'Accept': 'application/json' }
            });

            if (response.ok) {
                btn.innerHTML = '<i class="fas fa-check"></i> Message Sent!';
                btn.style.background = '#10B981';
                btn.style.borderColor = '#10B981';
                formNote.textContent = "Thank you! I'll get back to you shortly.";
                formNote.style.color = '#10B981';
                contactForm.reset();
            } else {
                throw new Error('Failed');
            }
        } catch {
            btn.innerHTML = '<i class="fas fa-times"></i> Failed to Send';
            btn.style.background = '#EF4444';
            formNote.textContent = 'Something went wrong. Please email me directly.';
            formNote.style.color = '#EF4444';
        }

        setTimeout(() => {
            btn.disabled = false;
            btn.innerHTML = originalHTML;
            btn.style.background = '';
            btn.style.borderColor = '';
            formNote.textContent = '';
        }, 4000);
    });
}

// ---- Parallax orbs on mouse move ----
document.addEventListener('mousemove', (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 20;
    const y = (e.clientY / window.innerHeight - 0.5) * 20;
    document.querySelectorAll('.orb-1').forEach(orb => {
        orb.style.transform = `translate(${x * 0.5}px, ${y * 0.5}px)`;
    });
    document.querySelectorAll('.orb-2').forEach(orb => {
        orb.style.transform = `translate(${-x * 0.3}px, ${-y * 0.3}px)`;
    });
});

// ---- Typing effect for code card ----
function typewriterEffect() {
    const codeBlock = document.querySelector('.code-block');
    if (!codeBlock) return;
    const lines = codeBlock.innerHTML.split('\n');
    codeBlock.innerHTML = '';
    codeBlock.style.opacity = '1';
    lines.forEach((line, i) => {
        setTimeout(() => {
            codeBlock.innerHTML += (i > 0 ? '\n' : '') + line;
        }, i * 180);
    });
}

const aboutSection = document.getElementById('about');
let typewriterDone = false;
if (aboutSection) {
    const aboutObs = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !typewriterDone) {
                typewriterDone = true;
                setTimeout(typewriterEffect, 400);
                aboutObs.disconnect();
            }
        });
    }, { threshold: 0.4 });
    aboutObs.observe(aboutSection);
}

// ---- Project card tilt effect ----
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
    });
    card.addEventListener('mouseleave', () => {
        card.style.transform = '';
    });
    // Ripple on click
    card.addEventListener('click', function (e) {
        const ripple = document.createElement('div');
        const rect = card.getBoundingClientRect();
        ripple.style.cssText = `
            position: absolute;
            width: 6px; height: 6px;
            background: rgba(201,168,76,0.4);
            border-radius: 50%;
            top: ${e.clientY - rect.top}px;
            left: ${e.clientX - rect.left}px;
            transform: translate(-50%, -50%) scale(0);
            animation: rippleAnim 0.5s ease-out forwards;
            pointer-events: none;
            z-index: 10;
        `;
        card.appendChild(ripple);
        setTimeout(() => ripple.remove(), 500);
    });
});

// ---- Language Tag Popups (mobile tap support) ----
document.querySelectorAll('.lang-tag-wrap').forEach(wrap => {
    wrap.addEventListener('click', (e) => {
        e.stopPropagation();
        const isActive = wrap.classList.contains('active');
        document.querySelectorAll('.lang-tag-wrap').forEach(w => w.classList.remove('active'));
        if (!isActive) wrap.classList.add('active');
    });
});
document.addEventListener('click', () => {
    document.querySelectorAll('.lang-tag-wrap').forEach(w => w.classList.remove('active'));
});

// ---- Skill tag click highlight ----
document.querySelectorAll('.skill-tag-item').forEach(tag => {
    tag.addEventListener('click', function () {
        this.classList.toggle('highlighted');
    });
});

// ---- Achievement card shimmer ----
document.querySelectorAll('.achievement-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        card.style.background = `radial-gradient(circle at ${x}% ${y}%, rgba(201,168,76,0.06), var(--cream) 60%)`;
    });
    card.addEventListener('mouseleave', () => {
        card.style.background = '';
    });
});

// ---- Stat count-up animation ----
function animateCountUp(el, target) {
    const isFloat = String(target).includes('.');
    const decimals = isFloat ? String(target).split('.')[1].length : 0;
    const duration = 1800;
    const start = performance.now();
    function update(now) {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = parseFloat((eased * target).toFixed(decimals));
        el.textContent = current;
        if (progress < 1) requestAnimationFrame(update);
        else el.textContent = target;
    }
    requestAnimationFrame(update);
}

const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.querySelectorAll('.stat-num').forEach(el => {
                const num = parseFloat(el.textContent.trim());
                if (!isNaN(num)) animateCountUp(el, num);
            });
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });
const heroStats = document.querySelector('.hero-stats');
if (heroStats) statsObserver.observe(heroStats);

// ---- Floating tags random drift ----
document.querySelectorAll('.tag-float').forEach((tag, i) => {
    const randomX = (Math.random() - 0.5) * 6;
    const randomY = (Math.random() - 0.5) * 6;
    const duration = 3 + Math.random() * 2;
    tag.style.setProperty('--dx', `${randomX}px`);
    tag.style.setProperty('--dy', `${randomY}px`);
    tag.style.animation = `tagDrift ${duration}s ease-in-out infinite`;
    tag.style.animationDelay = `${i * 0.4}s`;
});

// ---- Inject all dynamic styles ----
const dynamicStyles = document.createElement('style');
dynamicStyles.textContent = `
    @keyframes rippleAnim {
        to { transform: translate(-50%,-50%) scale(60); opacity: 0; }
    }
    @keyframes tagDrift {
        0%, 100% { transform: translate(0, 0); }
        50% { transform: translate(var(--dx, 4px), var(--dy, -4px)); }
    }
    .nav-link.active {
        color: var(--navy) !important;
        background: var(--cream-dark) !important;
    }
    .skill-tag-item.highlighted {
        background: var(--navy) !important;
        color: var(--cream) !important;
        border-color: var(--navy) !important;
    }
    .skill-tag-item.highlighted i,
    .skill-tag-item.highlighted span {
        color: var(--gold) !important;
    }
    .form-note a { text-decoration: underline; }
`;
document.head.appendChild(dynamicStyles);

// ---- Scroll progress bar ----
const progressBar = document.createElement('div');
progressBar.style.cssText = `
    position: fixed;
    top: 70px; left: 0;
    height: 2px;
    width: 0;
    background: linear-gradient(90deg, #C9A84C, #2A7B8C);
    z-index: 1001;
    transition: width 0.1s linear;
    pointer-events: none;
`;
document.body.appendChild(progressBar);

window.addEventListener('scroll', () => {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrolled = (window.scrollY / docHeight) * 100;
    progressBar.style.width = `${scrolled}%`;
});
