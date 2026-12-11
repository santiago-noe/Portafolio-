// Sabor Criollo: menú móvil, carrito de pedidos y formulario de consulta
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');
const cartPanel = document.getElementById('cart-panel');
const cartButton = document.getElementById('cart-button');
const cart = [];

const soles = (value) => 'S/ ' + value.toFixed(2);

/* ---------- Menú en móvil ---------- */
menuToggle.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', open);
  menuToggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
});

navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', false);
  });
});

/* ---------- Carrito ---------- */
function renderCart() {
  const list = document.getElementById('cart-items');
  list.replaceChildren();

  if (cart.length === 0) {
    const empty = document.createElement('li');
    empty.textContent = 'Todavía no agregaste platos.';
    list.append(empty);
  }

  cart.forEach((item, index) => {
    const li = document.createElement('li');
    li.className = 'cart-item';

    const label = document.createElement('span');
    label.textContent = item.qty + ' × ' + item.name + ' — ' + soles(item.price * item.qty);

    const remove = document.createElement('button');
    remove.type = 'button';
    remove.textContent = 'Quitar';
    remove.setAttribute('aria-label', 'Quitar ' + item.name);
    remove.addEventListener('click', () => {
      item.qty -= 1;
      if (item.qty === 0) cart.splice(index, 1);
      renderCart();
    });

    li.append(label, remove);
    list.append(li);
  });

  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  const total = cart.reduce((sum, item) => sum + item.qty * item.price, 0);
  document.getElementById('cart-count').textContent = count;
  document.getElementById('cart-total').textContent = soles(total);
}

function setCart(open) {
  cartPanel.hidden = !open;
  cartButton.setAttribute('aria-expanded', open);
  if (open) document.getElementById('close-cart').focus();
}

document.querySelectorAll('.add-button').forEach((button) => {
  button.addEventListener('click', () => {
    const name = button.dataset.name;
    const existing = cart.find((item) => item.name === name);
    if (existing) existing.qty += 1;
    else cart.push({ name, price: Number(button.dataset.price), qty: 1 });

    renderCart();
    document.getElementById('cart-feedback').textContent = '';
    const original = button.textContent;
    button.textContent = '✓ Agregado';
    setTimeout(() => { button.textContent = original; }, 1000);
  });
});

cartButton.setAttribute('aria-controls', 'cart-panel');
cartButton.addEventListener('click', () => setCart(cartPanel.hidden));
document.getElementById('close-cart').addEventListener('click', () => {
  setCart(false);
  cartButton.focus();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !cartPanel.hidden) setCart(false);
});

document.getElementById('checkout-button').addEventListener('click', () => {
  const feedback = document.getElementById('cart-feedback');
  if (cart.length === 0) {
    feedback.textContent = 'Agrega al menos un plato a tu pedido.';
    return;
  }
  const total = document.getElementById('cart-total').textContent;
  feedback.textContent = 'Pedido listo por ' + total + '. (Demo: no se realiza ningún cobro.)';
  cart.length = 0;
  renderCart();
});

/* ---------- Formulario de consulta ---------- */
document.getElementById('contact-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const form = event.target;
  const feedback = document.getElementById('form-feedback');

  if (!form.checkValidity()) {
    feedback.textContent = 'Revisa los campos: todos son obligatorios y el correo debe ser válido.';
    form.querySelector(':invalid').focus();
    return;
  }

  feedback.textContent = '¡Gracias, ' + form.name.value.trim() + '! Recibimos tu consulta (demo: no se envía a ningún servidor).';
  form.reset();
});

document.getElementById('year').textContent = new Date().getFullYear();
renderCart();
