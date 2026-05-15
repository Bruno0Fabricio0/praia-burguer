document.addEventListener('DOMContentLoaded', () => {
  setTimeout(() => {
    const loader = document.getElementById('loader');
    if (loader) {
      loader.classList.add('hidden');
    }
  }, 2000);

  renderProducts();
  setupEventListeners();
  initCart();
  initScrollEffects();
});

function renderProducts() {
  renderProductGrid('burgersGrid', products.burgers);
  renderProductGrid('combosGrid', products.combos);
  renderProductGrid('doubleCombosGrid', products.doubleCombos);
  renderProductGrid('extrasGrid', products.extras);
  renderProductGrid('drinksGrid', products.drinks);
}

function renderProductGrid(gridId, items) {
  const grid = document.getElementById(gridId);
  if (!grid) return;

  grid.innerHTML = items.map(item => `
    <div class="product-card" data-id="${item.id}">
      ${item.badge ? `<span class="badge">${item.badge}</span>` : ''}
      <div class="product-image">
        <img src="${item.image}" alt="${item.name}" loading="lazy">
      </div>
      <div class="product-content">
        <h3 class="product-name">${item.name}</h3>
        ${item.description ? `<p class="product-description">${item.description}</p>` : ''}
        <div class="product-footer">
          <span class="product-price">R$ ${item.price.toFixed(2).replace('.', ',')}</span>
          <div class="quantity-control">
            <button class="quantity-btn" onclick="decreaseQuantity(${item.id})">
              <i class="fas fa-minus"></i>
            </button>
            <span class="quantity-value" id="qty-${item.id}">${quantities[item.id] || 1}</span>
            <button class="quantity-btn" onclick="increaseQuantity(${item.id})">
              <i class="fas fa-plus"></i>
            </button>
          </div>
        </div>
        <button class="btn btn-primary add-btn" onclick="addToCart(${item.id})">
          <i class="fas fa-shopping-cart"></i>
          Adicionar
        </button>
      </div>
    </div>
  `).join('');
}

function setupEventListeners() {
  const cartBtn = document.getElementById('cartBtn');
  const closeCart = document.getElementById('closeCart');
  const cartOverlay = document.getElementById('cartOverlay');
  const checkoutBtn = document.getElementById('checkoutBtn');
  const closeModal = document.getElementById('closeModal');
  const cancelBtn = document.getElementById('cancelBtn');
  const confirmOrderBtn = document.getElementById('confirmOrderBtn');
  const whatsappFloat = document.getElementById('whatsappFloat');
  const backToTop = document.getElementById('backToTop');
  const menuToggle = document.getElementById('menuToggle');
  const deliveryType = document.getElementById('deliveryType');
  const paymentMethod = document.getElementById('paymentMethod');

  if (cartBtn) cartBtn.addEventListener('click', openCart);
  if (closeCart) closeCart.addEventListener('click', closeCartSidebar);
  if (cartOverlay) cartOverlay.addEventListener('click', closeCartSidebar);
  if (checkoutBtn) checkoutBtn.addEventListener('click', openCheckoutModal);
  if (closeModal) closeModal.addEventListener('click', closeCheckoutModalFn);
  if (cancelBtn) cancelBtn.addEventListener('click', closeCheckoutModalFn);
  if (confirmOrderBtn) confirmOrderBtn.addEventListener('click', handleCheckout);
  if (whatsappFloat) {
    whatsappFloat.addEventListener('click', () => {
      window.open('https://wa.me/5591983894988', '_blank');
    });
  }
  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      const nav = document.querySelector('.nav');
      if (nav) nav.classList.toggle('open');
    });
  }
  if (deliveryType) {
    deliveryType.addEventListener('change', (e) => {
      const addressGroup = document.getElementById('addressGroup');
      const neighborhoodGroup = document.getElementById('neighborhoodGroup');
      const referenceGroup = document.getElementById('referenceGroup');
      
      if (addressGroup) addressGroup.style.display = e.target.value === 'entrega' ? 'block' : 'none';
      if (neighborhoodGroup) neighborhoodGroup.style.display = e.target.value === 'entrega' ? 'block' : 'none';
      if (referenceGroup) referenceGroup.style.display = e.target.value === 'entrega' ? 'block' : 'none';
    });
  }
  if (paymentMethod) {
    paymentMethod.addEventListener('change', (e) => {
      const changeGroup = document.getElementById('changeGroup');
      if (changeGroup) {
        changeGroup.style.display = e.target.value === 'dinheiro' ? 'block' : 'none';
      }
    });
  }

  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      const nav = document.querySelector('.nav');
      if (nav) nav.classList.remove('open');
    });
  });
}

function openCart() {
  const sidebar = document.getElementById('cartSidebar');
  const overlay = document.getElementById('cartOverlay');
  if (sidebar) sidebar.classList.add('open');
  if (overlay) overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeCartSidebar() {
  const sidebar = document.getElementById('cartSidebar');
  const overlay = document.getElementById('cartOverlay');
  if (sidebar) sidebar.classList.remove('open');
  if (overlay) overlay.classList.remove('open');
  document.body.style.overflow = '';
}

function openCheckoutModal() {
  if (cart.length === 0) {
    showToast('Adicione itens ao carrinho primeiro!', 'error');
    return;
  }
  closeCartSidebar();
  const modal = document.getElementById('checkoutModal');
  if (modal) modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeCheckoutModalFn() {
  const modal = document.getElementById('checkoutModal');
  if (modal) modal.classList.remove('open');
  document.body.style.overflow = '';
}

function handleCheckout() {
  const customerName = document.getElementById('customerName')?.value.trim();
  const phone = document.getElementById('phone')?.value.trim();
  const deliveryType = document.getElementById('deliveryType')?.value;
  const address = document.getElementById('address')?.value.trim();
  const neighborhood = document.getElementById('neighborhood')?.value.trim();
  const reference = document.getElementById('reference')?.value.trim();
  const paymentMethod = document.getElementById('paymentMethod')?.value;
  const change = document.getElementById('change')?.value.trim();
  const observations = document.getElementById('observations')?.value.trim();

  if (!customerName) {
    showToast('Informe seu nome!', 'error');
    return;
  }
  if (!deliveryType) {
    showToast('Selecione retirada ou entrega!', 'error');
    return;
  }
  if (deliveryType === 'entrega' && !address) {
    showToast('Informe o endereço de entrega!', 'error');
    return;
  }
  if (!paymentMethod) {
    showToast('Selecione a forma de pagamento!', 'error');
    return;
  }

  const paymentMethodsMap = {
    'pix': 'PIX',
    'dinheiro': 'Dinheiro',
    'cartao': 'Cartão'
  };

  const orderData = {
    customerName,
    phone,
    deliveryType,
    address,
    neighborhood,
    reference,
    paymentMethod: paymentMethodsMap[paymentMethod],
    change,
    observations,
    items: [...cart],
    total: getCartTotal()
  };

  sendToWhatsApp(orderData);

  clearCart();
  closeCheckoutModalFn();

  const formFields = ['customerName', 'phone', 'deliveryType', 'address', 'neighborhood', 'reference', 'paymentMethod', 'change', 'observations'];
  formFields.forEach(fieldId => {
    const field = document.getElementById(fieldId);
    if (field) {
      if (field.tagName === 'SELECT') {
        field.value = '';
      } else {
        field.value = '';
      }
    }
  });

  const addressGroup = document.getElementById('addressGroup');
  if (addressGroup) addressGroup.style.display = 'none';

  showToast('Pedido enviado com sucesso!', 'success');
}
