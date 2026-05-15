let cart = [];
let quantities = {};

function initCart() {
  updateCartUI();
}

function findProductById(id) {
  const allProducts = [
    ...products.burgers,
    ...products.combos,
    ...products.doubleCombos,
    ...products.extras,
    ...products.drinks
  ];
  return allProducts.find(p => p.id === id);
}

function increaseQuantity(id) {
  quantities[id] = (quantities[id] || 1) + 1;
  updateQuantityDisplay(id);
}

function decreaseQuantity(id) {
  if ((quantities[id] || 1) > 1) {
    quantities[id] = (quantities[id] || 1) - 1;
    updateQuantityDisplay(id);
  }
}

function updateQuantityDisplay(id) {
  const qtyElement = document.getElementById(`qty-${id}`);
  if (qtyElement) {
    qtyElement.textContent = quantities[id] || 1;
  }
}

function addToCart(id) {
  const product = findProductById(id);
  if (!product) return;

  const qty = quantities[id] || 1;
  const existingItem = cart.find(item => item.id === id);

  if (existingItem) {
    existingItem.quantity += qty;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: qty,
      image: product.image
    });
  }

  quantities[id] = 1;
  updateQuantityDisplay(id);
  updateCartUI();
  showToast('Item adicionado ao carrinho!', 'success');
}

function updateCartItemQuantity(id, delta) {
  const item = cart.find(item => item.id === id);
  if (!item) return;

  item.quantity += delta;
  if (item.quantity <= 0) {
    removeFromCart(id);
  } else {
    updateCartUI();
  }
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  updateCartUI();
  showToast('Item removido do carrinho!', 'info');
}

function updateCartUI() {
  const cartItems = document.getElementById('cartItems');
  const totalPrice = document.getElementById('totalPrice');
  const cartCount = document.getElementById('cartCount');

  if (!cartItems || !totalPrice || !cartCount) return;

  if (cart.length === 0) {
    cartItems.innerHTML = `
      <div class="cart-empty">
        <i class="fas fa-shopping-cart"></i>
        <p>Seu carrinho está vazio</p>
      </div>
    `;
    totalPrice.textContent = 'R$ 0,00';
    cartCount.textContent = '0';
    return;
  }

  let total = 0;
  let totalItems = 0;

  cartItems.innerHTML = cart.map(item => {
    const itemTotal = item.price * item.quantity;
    total += itemTotal;
    totalItems += item.quantity;

    return `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}" class="cart-item-img">
        <div class="cart-item-info">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-price">R$ ${itemTotal.toFixed(2).replace('.', ',')}</div>
          <div class="cart-item-controls">
            <button class="quantity-btn" onclick="updateCartItemQuantity(${item.id}, -1)">
              <i class="fas fa-minus"></i>
            </button>
            <span class="quantity-value">${item.quantity}</span>
            <button class="quantity-btn" onclick="updateCartItemQuantity(${item.id}, 1)">
              <i class="fas fa-plus"></i>
            </button>
            <button class="remove-item" onclick="removeFromCart(${item.id})">
              <i class="fas fa-trash"></i>
            </button>
          </div>
        </div>
      </div>
    `;
  }).join('');

  totalPrice.textContent = `R$ ${total.toFixed(2).replace('.', ',')}`;
  cartCount.textContent = totalItems;
}

function getCartTotal() {
  return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
}

function clearCart() {
  cart = [];
  updateCartUI();
}
