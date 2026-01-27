// Base de datos de proyectos (Accesible globalmente)
const proyectos = [
    {
        titulo: "QR Master",
        desc: "Generador de códigos QR dinámicos con opciones de personalización.",
        tecnologias: ["HTML", "JS", "CSS"],
        url: "https://qr-master2.netlify.app/",
        tipo: "Frontend"
    },
    {
        titulo: "Webpify",
        desc: "Herramienta de optimización de imágenes a formato WebP para mejorar el SEO.",
        tecnologias: ["HTML", "JS", "Tailwind"],
        url: "https://webpify-webp.netlify.app/",
        tipo: "Frontend"
    },
    {
        titulo: "Icipro Perú",
        desc: "Sitio web corporativo especializado en ingeniería y construcción.",
        tecnologias: ["WordPress", "Elementor"],
        url: "https://iciproperu.com/",
        tipo: "WordPress"
    },
    {
        titulo: "Teccel Perú",
        desc: "E-commerce de tecnología y servicios técnicos.",
        tecnologias: ["WordPress", "WooCommerce"],
        url: "https://teccelperu.com/",
        tipo: "WordPress"
    },
    {
        titulo: "Agencia Ocean",
        desc: "Portal creativo para servicios de marketing digital.",
        tecnologias: ["WordPress", "Diseño UI"],
        url: "https://agenciaocean.net/",
        tipo: "WordPress"
    },
    {
        titulo: "Prociencia",
        desc: "Colaboración en plataforma institucional gubernamental.",
        tecnologias: ["WordPress", "PHP"],
        url: "https://prociencia.gob.pe/",
        tipo: "WordPress"
    },
    {
        titulo: "Beauty Now Perú",
        desc: "Tienda online de productos de belleza y cuidado personal.",
        tecnologias: ["WordPress", "WooCommerce"],
        url: "https://beautynowperu.com/",
        tipo: "WordPress"
    },
    {
        titulo: "Top Appraisal Solutions",
        desc: "Web de servicios de tasación inmobiliaria para el mercado internacional.",
        tecnologias: ["WordPress", "Multilingüe"],
        url: "https://topappraisalsolutions.com/",
        tipo: "WordPress"
    },
    {
        titulo: "Dinoa Perú",
        desc: "Web institucional para servicios industriales y comerciales.",
        tecnologias: ["WordPress", "SEO"],
        url: "https://www.dinoaperu.com/",
        tipo: "WordPress"
    }
];

// Inicializar iconos de Lucide
lucide.createIcons();

// Lógica del Menú Móvil
const menuBtn = document.getElementById('menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

function toggleMenu() {
    if (mobileMenu) {
        mobileMenu.classList.toggle('hidden');
        mobileMenu.classList.toggle('flex');
        document.body.classList.toggle('overflow-hidden');
    }
}

if (menuBtn) {
    menuBtn.addEventListener('click', toggleMenu);
}

// Efecto Scroll en Navbar
window.addEventListener('scroll', () => {
    const nav = document.getElementById('navbar');
    if (!nav) return;
    
    if (window.scrollY > 50) {
        nav.classList.add('py-2', 'mt-0', 'max-w-full', 'rounded-none');
        nav.classList.remove('mt-4', 'max-w-5xl', 'rounded-2xl');
    } else {
        nav.classList.remove('py-2', 'mt-0', 'max-w-full', 'rounded-none');
        nav.classList.add('mt-4', 'max-w-5xl', 'rounded-2xl');
    }
});

// Función para renderizar destacados (usada en index.html)
function renderDestacados() {
    const container = document.getElementById('proyectos-container');
    if (!container) return;

    const destacados = proyectos.slice(0, 6);
    container.innerHTML = destacados.map(p => crearCardHTML(p)).join('');
    lucide.createIcons();
}

// Función auxiliar para crear el HTML de la card (DRY: Don't Repeat Yourself)
function crearCardHTML(proyecto) {
    return `
        <div class="glass-card rounded-2xl overflow-hidden group hover:scale-[1.02] transition duration-300 flex flex-col h-full">
            <div class="h-48 bg-gradient-to-br ${proyecto.tipo === 'WordPress' ? 'from-blue-900 to-slate-800' : 'from-indigo-900 to-slate-800'} flex items-center justify-center p-4">
                <i data-lucide="${proyecto.tipo === 'WordPress' ? 'layout' : 'code-2'}" class="w-16 h-16 text-white/20"></i>
            </div>
            <div class="p-6 flex flex-col flex-grow">
                <div class="flex justify-between items-start mb-2">
                    <h3 class="text-xl font-bold">${proyecto.titulo}</h3>
                    <span class="text-[10px] uppercase tracking-widest px-2 py-1 bg-indigo-500/20 text-indigo-300 rounded-full border border-indigo-500/30">
                        ${proyecto.tipo}
                    </span>
                </div>
                <p class="text-slate-400 text-sm mb-4 flex-grow">${proyecto.desc}</p>
                <div class="flex flex-wrap gap-2 mb-6">
                    ${proyecto.tecnologias.map(tech => `<span class="text-xs px-2 py-1 bg-slate-700/50 rounded-md text-slate-300">${tech}</span>`).join('')}
                </div>
                <a href="${proyecto.url}" target="_blank" class="text-cyan-400 hover:text-cyan-300 font-medium flex items-center gap-1 mt-auto">
                    Explorar <i data-lucide="external-link" class="w-4 h-4"></i>
                </a>
            </div>
        </div>
    `;
}

document.addEventListener('DOMContentLoaded', renderDestacados);