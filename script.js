const MAX_LENGTH = 300;
const EMAIL = 'noe.yupanqui.27@unsch.edu.pe';

const menuButton = document.querySelector('.mobile-menu-button');
const mobileNav = document.getElementById('mobile-nav');
const recommendation = document.getElementById('new_recommendation');
const recommenderName = document.getElementById('recommender_name');

/* ---------- Recomendaciones (tareas 7 y 9) ---------- */

function addRecommendation() {
    const text = recommendation.value.trim();

    // Un mensaje vacío no se añade: se avisa a la persona
    if (text === '') {
        showError('Escribe un mensaje antes de enviar.');
        recommendation.focus();
        return;
    }

    // Se inserta como texto plano para que no se ejecute HTML escrito en el formulario
    const element = document.createElement('div');
    element.className = 'recommendation recommendation-new';
    element.append(createQuote('“'), ' ' + text + ' ', createQuote('”'));

    if (recommenderName.value.trim() !== '') {
        const author = document.createElement('p');
        author.className = 'recommendation-author';
        author.textContent = recommenderName.value.trim();
        element.append(author);
    }

    document.getElementById('all_recommendations').appendChild(element);

    recommendation.value = '';
    recommenderName.value = '';
    updateCounter();
    showError('');

    element.scrollIntoView({ block: 'center' });
    showPopup(true);
}

function createQuote(character) {
    const quote = document.createElement('span');
    quote.textContent = character;
    return quote;
}

function showPopup(bool) {
    const popup = document.getElementById('popup');
    const visibility = bool ? 'visible' : 'hidden';

    popup.style.visibility = visibility;
    popup.classList.toggle('active', bool);
    document.getElementById('popup_backdrop').style.visibility = visibility;

    // El foco del teclado entra en la ventana y vuelve al formulario al cerrarla
    const target = bool ? popup.querySelector('button') : document.getElementById('recommend_btn');
    target.focus({ preventScroll: true });
}

function showError(text) {
    document.getElementById('form_error').textContent = text;
    recommendation.setAttribute('aria-invalid', text !== '');
}

function updateCounter() {
    document.getElementById('char_count').textContent = recommendation.value.length + ' / ' + MAX_LENGTH;
}

recommendation.addEventListener('input', () => {
    updateCounter();
    showError('');
});

/* ---------- Navegación (tareas 2 y 8) ---------- */

function toggleMenu(open) {
    mobileNav.classList.toggle('active', open);
    menuButton.setAttribute('aria-expanded', open);
}

menuButton.addEventListener('click', () => {
    toggleMenu(!mobileNav.classList.contains('active'));
});

// Cerrar el menú al hacer clic en cualquier enlace
mobileNav.addEventListener('click', (event) => {
    if (event.target.matches('a')) toggleMenu(false);
});

// La cabecera es fija, así que los enlaces a #home suben la página con JavaScript
document.querySelectorAll('a[href="#home"]').forEach((link) => {
    link.addEventListener('click', (event) => {
        event.preventDefault();
        window.scrollTo({ top: 0 });
    });
});

// Marca en el menú la sección visible y muestra el icono de inicio al bajar
function updateOnScroll() {
    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
    const sections = [...document.querySelectorAll('main > section')];
    const passed = sections.filter((section) => section.getBoundingClientRect().top <= window.innerHeight * 0.35);
    const current = atBottom ? sections.at(-1) : passed.at(-1) || sections[0];

    document.querySelectorAll('.topmenu').forEach((link) => {
        if (link.getAttribute('href') === '#' + current.id) {
            link.setAttribute('aria-current', 'true');
        } else {
            link.removeAttribute('aria-current');
        }
    });

    document.querySelector('.iconbutton').classList.toggle('is-visible', window.scrollY > 300);
}

window.addEventListener('scroll', updateOnScroll, { passive: true });
window.addEventListener('resize', updateOnScroll);

document.addEventListener('keydown', (event) => {
    const popupOpen = document.getElementById('popup').classList.contains('active');
    if (event.key === 'Escape') {
        if (popupOpen) showPopup(false);
        toggleMenu(false);
    }
    // La ventana tiene un solo botón: el foco se queda en él mientras está abierta
    if (event.key === 'Tab' && popupOpen) event.preventDefault();
});

/* ---------- Contacto ---------- */

// Abre la aplicación de correo con el mensaje ya escrito
document.getElementById('contact_form').addEventListener('submit', (event) => {
    event.preventDefault();
    const name = [document.getElementById('first-name').value, document.getElementById('last-name').value]
        .map((value) => value.trim())
        .filter(Boolean)
        .join(' ');
    const subject = encodeURIComponent('Contacto desde el portafolio: ' + name);
    const body = encodeURIComponent(document.getElementById('message').value.trim() + '\n\n' + name);
    window.location.href = 'mailto:' + EMAIL + '?subject=' + subject + '&body=' + body;
});

updateCounter();
updateOnScroll();
