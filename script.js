function descargarCV() {
    const link = document.createElement('a');
    link.href = 'CV.pdf'; // Ruta de tu archivo
    link.download = 'Mi_CV.pdf'; // Nombre con el que se guardará
    link.click();
}

const mobileMenuButton = document.querySelector('.mobile-menu-button');
if (mobileMenuButton) {
    mobileMenuButton.addEventListener('click', function () {
        const mobileNav = document.querySelector('.mobile-nav');
        if (mobileNav) {
            mobileNav.classList.toggle('active');
        }
    });
}

// Cerrar el menú al hacer clic en cualquier enlace
document.querySelectorAll('.mobile-nav a').forEach(link => {
    link.addEventListener('click', () => {
        const mobileNav = document.querySelector('.mobile-nav');
        if (mobileNav) {
            mobileNav.classList.remove('active');
        }
    });
});

function addRecommendation() {
    const recommendation = document.getElementById('new_recommendation');
    const recommenderName = document.getElementById('recommender_name');

    if (recommendation && recommendation.value != null && recommendation.value.trim() !== '') {
        showPopup(true);

        const element = document.createElement('div');
        element.setAttribute('class', 'recommendation');

        const openQuote = document.createElement('span');
        openQuote.innerHTML = '&#8220;';

        const closeQuote = document.createElement('span');
        closeQuote.innerHTML = '&#8221;';

        const messageText = recommenderName && recommenderName.value.trim() !== ''
            ? `${recommendation.value.trim()} — ${recommenderName.value.trim()}`
            : recommendation.value.trim();

        element.appendChild(openQuote);
        element.appendChild(document.createTextNode(' ' + messageText + ' '));
        element.appendChild(closeQuote);

        const list = document.getElementById('all_recommendations');
        if (list) {
            list.appendChild(element);
        }

        recommendation.value = '';
        if (recommenderName) {
            recommenderName.value = '';
        }
    }
}

function showPopup(bool) {
    const popup = document.getElementById('popup');
    if (!popup) return;

    if (bool) {
        popup.style.visibility = 'visible';
        popup.classList.add('active');
    } else {
        popup.style.visibility = 'hidden';
        popup.classList.remove('active');
    }
}
