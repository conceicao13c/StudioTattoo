// ============================================================
// INK.STUDIO — script.js
// ============================================================

// ---- Carrinho de Compras ----
let cart = JSON.parse(localStorage.getItem('ink-cart') || '[]');

function updateCartCounter() {
    const counter = document.getElementById('cart-counter');
    if (counter) {
        counter.textContent = cart.reduce((sum, item) => sum + item.qty, 0);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    updateCartCounter();

    // Botões "Comprar Agora"
    document.querySelectorAll('.add-to-cart').forEach((btn, i) => {
        btn.addEventListener('click', () => {
            const card = btn.closest('.produto-card');
            const name = card.querySelector('h3').textContent;
            const priceText = card.querySelector('.produto-valor').textContent;
            const price = parseFloat(priceText.replace('R$', '').replace(',', '.').trim());

            const existing = cart.find(p => p.name === name);
            if (existing) {
                existing.qty += 1;
            } else {
                cart.push({ name, price, qty: 1 });
            }

            localStorage.setItem('ink-cart', JSON.stringify(cart));
            updateCartCounter();

            // Feedback visual no botão
            btn.textContent = '✓ Adicionado!';
            btn.style.backgroundColor = '#333';
            setTimeout(() => {
                btn.textContent = 'Comprar Agora';
                btn.style.backgroundColor = '';
            }, 1500);
        });
    });

    // Botão do carrinho (ícone 🛒) — ir para pagamento
    const cartIcon = document.querySelector('[title="carrinho"], #cart-icon');
    if (cartIcon) {
        cartIcon.addEventListener('click', () => {
            window.location.href = 'pagamento.html';
        });
    }
});

// ---- Menu Mobile (Hamburger) ----
document.addEventListener('DOMContentLoaded', () => {
    const header = document.querySelector('header');
    const navLinks = document.querySelector('.nav-links');

    // Injeta botão hamburger dinamicamente
    const hamburger = document.createElement('button');
    hamburger.id = 'hamburger';
    hamburger.innerHTML = '&#9776;';
    hamburger.setAttribute('aria-label', 'Abrir menu');
    hamburger.setAttribute('aria-expanded', 'false');
    hamburger.style.cssText = `
        display: none;
        background: none;
        border: none;
        color: white;
        font-size: 1.8rem;
        cursor: pointer;
        line-height: 1;
    `;

    const navContainer = document.querySelector('.nav-container');
    if (navContainer) navContainer.appendChild(hamburger);

    hamburger.addEventListener('click', () => {
        const isOpen = navLinks.classList.toggle('nav-open');
        hamburger.setAttribute('aria-expanded', isOpen);
        hamburger.innerHTML = isOpen ? '&times;' : '&#9776;';
    });

    // Fechar ao clicar em link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('nav-open');
            hamburger.innerHTML = '&#9776;';
        });
    });

    // Mostrar hamburguer no mobile via JS (garante que o CSS não sobrescreve)
    function checkMobile() {
        if (window.innerWidth <= 768) {
            hamburger.style.display = 'block';
        } else {
            hamburger.style.display = 'none';
            navLinks.classList.remove('nav-open');
        }
    }

    checkMobile();
    window.addEventListener('resize', checkMobile);
});

// Estilos para nav mobile (injectados via JS para não depender de alteração no CSS)
const mobileStyle = document.createElement('style');
mobileStyle.textContent = `
    @media (max-width: 768px) {
        .nav-links {
            display: none !important;
            flex-direction: column;
            position: absolute;
            top: 64px;
            left: 0;
            width: 100%;
            background-color: #111111;
            padding: 20px;
            gap: 20px;
            z-index: 999;
            box-shadow: 0 8px 20px rgba(0,0,0,0.2);
        }
        .nav-links.nav-open {
            display: flex !important;
        }
        #hamburger {
            display: block !important;
        }
    }
`;
document.head.appendChild(mobileStyle);

// ---- Animação de entrada (scroll reveal suave) ----
document.addEventListener('DOMContentLoaded', () => {
    const revealStyle = document.createElement('style');
    revealStyle.textContent = `
        .reveal {
            opacity: 0;
            transform: translateY(30px);
            transition: opacity 0.6s ease, transform 0.6s ease;
        }
        .reveal.visible {
            opacity: 1;
            transform: translateY(0);
        }
    `;
    document.head.appendChild(revealStyle);

    const targets = document.querySelectorAll('.produto-card, .portfolio-item, .form-section');
    targets.forEach(el => el.classList.add('reveal'));

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    targets.forEach(el => observer.observe(el));
});
