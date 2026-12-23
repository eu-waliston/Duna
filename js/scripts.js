/* ---------- 1. BARRA DE PROGRESSO DE LEITURA ---------- */
const barra = document.getElementById('progress-bar');
window.addEventListener('scroll', () => {
    const alturaTotal = document.documentElement.scrollHeight - window.innerHeight;
    const progresso = (window.scrollY / alturaTotal) * 100;
    barra.style.width = progresso + '%';
});

/* ---------- 2. CABEÇALHO COMPACTO AO ROLAR ---------- */
const cabecalho = document.getElementById('cabecalho');
window.addEventListener('scroll', () => {
    if (window.scrollY > 80) {
        cabecalho.classList.add('compacta');
    } else {
        cabecalho.classList.remove('compacta');
    }
});

/* ---------- 3. MENU MOBILE ---------- */
const menuToggle = document.getElementById('menu-toggle');
const navPrincipal = document.getElementById('nav-principal');
menuToggle.addEventListener('click', () => {
    navPrincipal.classList.toggle('aberto');
});
// Fechar menu ao clicar em um link
document.querySelectorAll('#nav-principal a').forEach(link => {
    link.addEventListener('click', () => {
        navPrincipal.classList.remove('aberto');
    });
});

/* ---------- 4. REVELAÇÃO AO ROLAR (Intersection Observer) ---------- */
const observador = new IntersectionObserver((entradas) => {
    entradas.forEach(entrada => {
        if (entrada.isIntersecting) {
            entrada.target.classList.add('visivel');
            // Opcional: parar de observar após revelar
            observador.unobserve(entrada.target);
        }
    });
}, { threshold: 0.12 });

document.querySelectorAll('.revelar').forEach(el => observador.observe(el));

/* ---------- 5. CONTADORES ANIMADOS ---------- */
let contadoresIniciados = false;
const secaoNumeros = document.getElementById('numeros');

function animarContadores() {
    if (contadoresIniciados) return;
    contadoresIniciados = true;
    const numeros = document.querySelectorAll('.contador-item .numero');
    numeros.forEach(numero => {
        const alvo = parseInt(numero.getAttribute('data-alvo'), 10);
        const duracao = 1800; // ms
        const inicio = performance.now();

        function atualizar(agora) {
            const progresso = Math.min((agora - inicio) / duracao, 1);
            // easing outQuad
            const eased = 1 - (1 - progresso) * (1 - progresso);
            const valorAtual = Math.floor(eased * alvo);
            numero.textContent = valorAtual.toLocaleString('pt-BR');
            if (progresso < 1) {
                requestAnimationFrame(atualizar);
            } else {
                numero.textContent = alvo.toLocaleString('pt-BR');
            }
        }
        requestAnimationFrame(atualizar);
    });
}

const observadorContadores = new IntersectionObserver((entradas) => {
    entradas.forEach(entrada => {
        if (entrada.isIntersecting) {
            animarContadores();
            observadorContadores.disconnect();
        }
    });
}, { threshold: 0.3 });

if (secaoNumeros) observadorContadores.observe(secaoNumeros);

/* ---------- 6. EFEITO DE DIGITAÇÃO NO HERO (opcional) ---------- */
// Pequeno efeito de parallax no fundo do hero ao mover o mouse
const hero = document.querySelector('.hero');
if (hero && window.matchMedia('(pointer: fine)').matches) {
    hero.addEventListener('mousemove', (e) => {
        const x = (e.clientX / window.innerWidth - 0.5) * 10;
        const y = (e.clientY / window.innerHeight - 0.5) * 10;
        hero.style.backgroundPosition = `calc(50% + ${x}px) calc(50% + ${y}px)`;
    });
}
