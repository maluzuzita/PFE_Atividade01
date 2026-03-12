document.addEventListener('DOMContentLoaded', () => {
  const cartValueEl = document.getElementById('cart-value');
  const cartCountEl = document.getElementById('cart-count');
  let total = 0;
  let count = 0;

  function formatCurrency(value) {
    return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  }

  function updateHeader() {
    if (cartCountEl) {
      cartCountEl.textContent = count;
    }
    if (cartValueEl) {
      cartValueEl.textContent = formatCurrency(total);
    }
  }

  function handleAddToCart(event) {
    const button = event.currentTarget;
    const card = button.closest('.card-produto');
    if (!card) return;
    const priceEl = card.querySelector('p');
    if (!priceEl) return;
    const priceText = priceEl.textContent.replace(/[R$\s\.]/g, '').replace(',', '.');
    const price = parseFloat(priceText);
    if (isNaN(price)) return;
    total += price;
    count += 1;
    updateHeader();
  }

  const addButtons = document.querySelectorAll('.carrinho-produto');
  addButtons.forEach((btn) => {
    btn.addEventListener('click', handleAddToCart);
  });

  const checkoutBtn = document.getElementById('checkout-btn');
  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
      alert('Compra finalizada!');
      total = 0;
      count = 0;
      updateHeader();
    });
  }

  updateHeader();
});
