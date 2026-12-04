const menuData = [
  {
    id: 1,
    category: 'burger',
    featured: true,
    name: 'Double Brasa Smash',
    price: 11.50,
    gf: true,
    lf: false,
    img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=80',
    desc: 'Doppio patty di manzo frollato schiacciato su piastra, doppia fetta di cheddar stagionato, cipolla caramellata, cetriolini e salsa Brasa.',
    allergens: 'Glutine (nel bun classico), Lattosio, Uova, Senape, Sesamo',
    removables: ['Cipolla caramellata', 'Cetriolini', 'Salsa Brasa', 'Cheddar'],
    extras: [
      { name: 'Bun Senza Glutine', price: 1.50 },
      { name: 'Patty Extra 100g', price: 3.00 },
      { name: 'Bacon Croccante', price: 2.00 },
      { name: 'Doppio Cheddar', price: 1.50 }
    ]
  },
  {
    id: 2,
    category: 'burger',
    featured: true,
    name: 'Truffle & Smoke Burger',
    price: 13.00,
    gf: true,
    lf: false,
    img: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=900&q=80',
    desc: 'Doppio smash burger, scamorza affumicata, funghi cardoncelli saltati al timo e maionese al tartufo nero estivo.',
    allergens: 'Glutine, Lattosio, Uova, Sesamo',
    removables: ['Funghi cardoncelli', 'Maionese al tartufo', 'Scamorza affumicata'],
    extras: [
      { name: 'Bun Senza Glutine', price: 1.50 },
      { name: 'Bacon Croccante', price: 2.00 },
      { name: 'Uovo all’occhio di bue', price: 1.50 }
    ]
  },
  {
    id: 3,
    category: 'burger',
    featured: false,
    name: 'Green Crunch Plant Burger',
    price: 11.00,
    gf: true,
    lf: true,
    img: 'https://images.unsplash.com/photo-1520072959219-c595dc870360?auto=format&fit=crop&w=900&q=80',
    desc: 'Burger 100% vegetale di piselli e barbabietola arrostita, avocado fresco, pomodoro cuore di bue e salsa BBQ affumicata.',
    allergens: 'Glutine (nel bun classico), Soia, Senape',
    removables: ['Avocado', 'Pomodoro', 'Salsa BBQ'],
    extras: [
      { name: 'Bun Senza Glutine', price: 1.50 },
      { name: 'Cheddar Vegano', price: 1.80 },
      { name: 'Cipolla Croccante', price: 1.00 }
    ]
  },
  {
    id: 4,
    category: 'chicken',
    featured: true,
    name: 'Nashville Hot Chicken',
    price: 10.90,
    gf: false,
    lf: true,
    img: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=900&q=80',
    desc: 'Sovracoscia di pollo ruspante marinata 24h e fritta croccante, insalata coleslaw, cetriolini e glassa piccante al miele.',
    allergens: 'Glutine, Uova, Senape, Sesamo',
    removables: ['Insalata Coleslaw', 'Cetriolini', 'Glassa al miele'],
    extras: [
      { name: 'Extra Pollo Croccante', price: 3.50 },
      { name: 'Cheddar Fuso', price: 1.50 }
    ]
  },
  {
    id: 5,
    category: 'sides',
    featured: true,
    name: 'Patate Dippers & Cheddar',
    price: 5.50,
    gf: true,
    lf: false,
    img: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=900&q=80',
    desc: 'Patate fresche con buccia tagliate a barchetta, fonduta calda di cheddar e granella di bacon affumicato.',
    allergens: 'Lattosio (rimuovibile)',
    removables: ['Fonduta di Cheddar', 'Bacon affumicato'],
    extras: [
      { name: 'Salsa Brasa a parte', price: 1.00 },
      { name: 'Jalapeños a rondelle', price: 1.00 }
    ]
  },
  {
    id: 6,
    category: 'sides',
    featured: false,
    name: 'Anelli di Cipolla Artigianali',
    price: 4.80,
    gf: false,
    lf: true,
    img: 'https://images.unsplash.com/photo-1639024471283-03518883512d?auto=format&fit=crop&w=900&q=80',
    desc: 'Anelli di cipolla dolce pastellati alla birra chiara e serviti con salsa BBQ affumicata.',
    allergens: 'Glutine, Senape',
    removables: ['Salsa BBQ'],
    extras: [
      { name: 'Maionese al Tartufo', price: 1.20 }
    ]
  },
  {
    id: 7,
    category: 'drinks',
    featured: false,
    name: 'Limonata Artigianale allo Zenzero',
    price: 3.80,
    gf: true,
    lf: true,
    img: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=900&q=80',
    desc: 'Limoni spremuti al momento, radice di zenzero fresco, menta e ghiaccio cristallino.',
    allergens: 'Nessun allergene dichiarato',
    removables: ['Ghiaccio', 'Zenzero', 'Menta'],
    extras: []
  },
  {
    id: 8,
    category: 'drinks',
    featured: false,
    name: 'Milkshake Caramello Salato',
    price: 5.20,
    gf: true,
    lf: false,
    img: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=900&q=80',
    desc: 'Gelato artigianale alla vaniglia del Madagascar, latte fresco, salsa al caramello salato e panna montata.',
    allergens: 'Lattosio',
    removables: ['Panna montata'],
    extras: [
      { name: 'Granella di Nocciola', price: 0.80 }
    ]
  }
];

const storesData = [
  {
    label: 'Milano — Navigli (Ripa di Porta Ticinese 45)',
    map: 'https://www.openstreetmap.org/export/embed.html?bbox=9.1680%2C45.4480%2C9.1820%2C45.4550&layer=mapnik&marker=45.4515%2C9.1750'
  },
  {
    label: 'Roma — Trastevere (Viale di Trastevere 112)',
    map: 'https://www.openstreetmap.org/export/embed.html?bbox=12.4630%2C41.8810%2C12.4770%2C41.8880&layer=mapnik&marker=41.8845%2C12.4700'
  },
  {
    label: 'Napoli — Chiaia (Via Bisignano 28)',
    map: 'https://www.openstreetmap.org/export/embed.html?bbox=14.2340%2C40.8330%2C14.2480%2C40.8400&layer=mapnik&marker=40.8365%2C14.2410'
  }
];

let cart = [];
let activeCategory = 'all';
let currentProduct = null;
let selectedRemoved = [];
let selectedExtras = [];
let selectedSpice = 'Delicato';
let selectedQty = 1;
let promoDiscount = 0;

function formatEuro(val) {
  return `€ ${val.toFixed(2).replace('.', ',')}`;
}

function updateLiveStoreStatus() {
  const hour = new Date().getHours();
  const isOpen = (hour >= 12 && hour < 16) || (hour >= 18 || hour === 0);
  const dot = document.querySelector('.status-dot');
  const text = document.getElementById('status-text');
  if (isOpen) {
    dot.style.background = '#1e7e48';
    text.textContent = 'Aperto ora • Cucina attiva';
  } else {
    dot.style.background = '#e6481e';
    text.textContent = 'Chiuso • Riapre alle 12:00';
  }
}

function switchPage(pageName) {
  document.querySelectorAll('.page-view').forEach(p => p.classList.remove('active'));
  const target = document.getElementById(`page-${pageName}`);
  if (target) target.classList.add('active');

  document.querySelectorAll('.nav-btn[data-nav]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.nav === pageName);
  });

  window.scrollTo({ top: 0, behavior: 'smooth' });
  if (pageName === 'checkout') renderCheckoutSummary();
}

document.querySelectorAll('[data-nav]').forEach(el => {
  el.addEventListener('click', (e) => {
    e.preventDefault();
    switchPage(el.dataset.nav);
  });
});

function createProductCardHTML(item) {
  const badges = [];
  if (item.gf) badges.push('<span class="diet-tag">🌾 Senza Glutine</span>');
  if (item.lf) badges.push('<span class="diet-tag">🥛 Senza Lattosio</span>');

  return `
    <article class="product-card">
      <div class="prod-media">
        <img src="${item.img}" alt="${item.name}" loading="lazy" />
        <div class="diet-badges">${badges.join('')}</div>
      </div>
      <div class="prod-body">
        <h3>${item.name}</h3>
        <p>${item.desc}</p>
        <div class="allergen-mini">⚠️ Allergeni: ${item.allergens}</div>
        <div class="prod-footer">
          <span class="prod-price">${formatEuro(item.price)}</span>
          <button class="btn-fire small" onclick="openCustomizer(${item.id})">Personalizza +</button>
        </div>
      </div>
    </article>
  `;
}

function renderHomeFeatured() {
  const container = document.getElementById('home-featured-grid');
  container.innerHTML = menuData.filter(i => i.featured).map(createProductCardHTML).join('');
}

function renderMenuGrid() {
  const onlyGF = document.getElementById('filter-gf').checked;
  const onlyLF = document.getElementById('filter-lf').checked;

  const filtered = menuData.filter(item => {
    const catOk = activeCategory === 'all' || item.category === activeCategory;
    const gfOk = !onlyGF || item.gf;
    const lfOk = !onlyLF || item.lf;
    return catOk && gfOk && lfOk;
  });

  const grid = document.getElementById('menu-products-grid');
  if (filtered.length === 0) {
    grid.innerHTML = '<p>Nessun prodotto corrisponde ai filtri dietetici selezionati.</p>';
    return;
  }
  grid.innerHTML = filtered.map(createProductCardHTML).join('');
}

document.querySelectorAll('.cat-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    activeCategory = btn.dataset.cat;
    renderMenuGrid();
  });
});

document.getElementById('filter-gf').addEventListener('change', renderMenuGrid);
document.getElementById('filter-lf').addEventListener('change', renderMenuGrid);

window.openCustomizer = function(id) {
  currentProduct = menuData.find(p => p.id === id);
  if (!currentProduct) return;

  selectedRemoved = [];
  selectedExtras = [];
  selectedSpice = 'Delicato';
  selectedQty = 1;

  document.getElementById('cust-img').src = currentProduct.img;
  document.getElementById('cust-cat').textContent = currentProduct.category.toUpperCase();
  document.getElementById('cust-title').textContent = currentProduct.name;
  document.getElementById('cust-desc').textContent = currentProduct.desc;
  document.getElementById('cust-allergens').textContent = currentProduct.allergens;
  document.getElementById('cust-qty').textContent = '1';

  const remGroup = document.getElementById('removable-group');
  const remBox = document.getElementById('removable-options');
  if (currentProduct.removables.length > 0) {
    remGroup.classList.remove('hidden');
    remBox.innerHTML = currentProduct.removables.map(ing => `
      <button type="button" class="opt-chip" data-rem="${ing}">- ${ing}</button>
    `).join('');
    remBox.querySelectorAll('.opt-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        const val = chip.dataset.rem;
        chip.classList.toggle('removed');
        if (selectedRemoved.includes(val)) {
          selectedRemoved = selectedRemoved.filter(i => i !== val);
        } else {
          selectedRemoved.push(val);
        }
      });
    });
  } else {
    remGroup.classList.add('hidden');
  }

  const extGroup = document.getElementById('extras-group');
  const extBox = document.getElementById('extra-options');
  if (currentProduct.extras.length > 0) {
    extGroup.classList.remove('hidden');
    extBox.innerHTML = currentProduct.extras.map((ext, idx) => `
      <button type="button" class="opt-chip" data-ext="${idx}">+ ${ext.name} (${formatEuro(ext.price)})</button>
    `).join('');
    extBox.querySelectorAll('.opt-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        const extObj = currentProduct.extras[Number(chip.dataset.ext)];
        chip.classList.toggle('added');
        const exists = selectedExtras.find(e => e.name === extObj.name);
        if (exists) {
          selectedExtras = selectedExtras.filter(e => e.name !== extObj.name);
        } else {
          selectedExtras.push(extObj);
        }
        updateCustomizerPrice();
      });
    });
  } else {
    extGroup.classList.add('hidden');
  }

  const spiceGroup = document.getElementById('spice-group');
  if (currentProduct.category === 'burger' || currentProduct.category === 'chicken') {
    spiceGroup.classList.remove('hidden');
    document.querySelectorAll('.spice-btn').forEach(b => {
      b.classList.toggle('active', b.dataset.spice === 'Delicato');
    });
  } else {
    spiceGroup.classList.add('hidden');
  }

  updateCustomizerPrice();
  document.getElementById('customizer-modal').classList.remove('hidden');
};

document.querySelectorAll('.spice-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.spice-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    selectedSpice = btn.dataset.spice;
  });
});

function updateCustomizerPrice() {
  if (!currentProduct) return;
  const extrasSum = selectedExtras.reduce((acc, e) => acc + e.price, 0);
  const unitPrice = currentProduct.price + extrasSum;
  document.getElementById('cust-total-price').textContent = formatEuro(unitPrice * selectedQty);
}

document.getElementById('qty-minus').addEventListener('click', () => {
  if (selectedQty > 1) {
    selectedQty--;
    document.getElementById('cust-qty').textContent = selectedQty;
    updateCustomizerPrice();
  }
});

document.getElementById('qty-plus').addEventListener('click', () => {
  selectedQty++;
  document.getElementById('cust-qty').textContent = selectedQty;
  updateCustomizerPrice();
});

document.getElementById('confirm-add-cart').addEventListener('click', () => {
  if (!currentProduct) return;
  const extrasSum = selectedExtras.reduce((acc, e) => acc + e.price, 0);
  const unitPrice = currentProduct.price + extrasSum;

  const notes = [];
  if (selectedRemoved.length) notes.push(`Senza: ${selectedRemoved.join(', ')}`);
  if (selectedExtras.length) notes.push(`Extra: ${selectedExtras.map(e => e.name).join(', ')}`);
  if (currentProduct.category === 'burger' || currentProduct.category === 'chicken') {
    notes.push(`Piccantezza: ${selectedSpice}`);
  }

  cart.push({
    name: currentProduct.name,
    qty: selectedQty,
    unitPrice,
    totalPrice: unitPrice * selectedQty,
    details: notes.join(' • ')
  });

  updateCartUI();
  document.getElementById('customizer-modal').classList.add('hidden');
  document.getElementById('cart-drawer').classList.remove('hidden');
});

function updateCartUI() {
  const totalCount = cart.reduce((acc, item) => acc + item.qty, 0);
  document.getElementById('cart-count').textContent = totalCount;

  const drawerList = document.getElementById('drawer-items');
  if (cart.length === 0) {
    drawerList.innerHTML = '<p style="color: var(--muted)">Il tuo vassoio è vuoto. Aggiungi un burger dal menu!</p>';
    document.getElementById('drawer-total').textContent = '€ 0,00';
    return;
  }

  let sum = 0;
  drawerList.innerHTML = cart.map((item, idx) => {
    sum += item.totalPrice;
    return `
      <div class="cart-row">
        <div>
          <strong>${item.qty}x ${item.name}</strong>
          <div class="cart-row-mods">${item.details || 'Ricetta originale'}</div>
        </div>
        <div style="text-align: right;">
          <div><strong>${formatEuro(item.totalPrice)}</strong></div>
          <button class="remove-item-btn" onclick="removeCartItem(${idx})">Rimuovi</button>
        </div>
      </div>
    `;
  }).join('');

  document.getElementById('drawer-total').textContent = formatEuro(sum);
}

window.removeCartItem = function(idx) {
  cart.splice(idx, 1);
  updateCartUI();
  renderCheckoutSummary();
};

document.querySelectorAll('.store-card').forEach(card => {
  card.addEventListener('click', () => {
    document.querySelectorAll('.store-card').forEach(c => c.classList.remove('active'));
    card.classList.add('active');
    const idx = Number(card.dataset.store);
    document.getElementById('store-map-frame').src = storesData[idx].map;
    document.getElementById('selected-store-label').textContent = `Stai visualizzando: ${storesData[idx].label}`;
  });
});

function renderCheckoutSummary() {
  const list = document.getElementById('checkout-items-list');
  if (cart.length === 0) {
    list.innerHTML = '<p style="color: var(--muted)">Nessun prodotto nel carrello.</p>';
  } else {
    list.innerHTML = cart.map(item => `
      <div class="sum-item">
        <span>${item.qty}x ${item.name}</span>
        <strong>${formatEuro(item.totalPrice)}</strong>
      </div>
    `).join('');
  }

  const subtotal = cart.reduce((acc, i) => acc + i.totalPrice, 0);
  const deliveryType = document.querySelector('input[name="deliveryType"]:checked').value;
  const deliveryFee = (deliveryType === 'delivery' && subtotal > 0) ? 2.50 : 0;
  const discountVal = subtotal * promoDiscount;
  const grandTotal = Math.max(0, subtotal - discountVal + deliveryFee);

  document.getElementById('sum-subtotal').textContent = formatEuro(subtotal);
  document.getElementById('sum-delivery').textContent = deliveryFee === 0 ? 'Gratis' : formatEuro(deliveryFee);

  const discRow = document.getElementById('discount-row');
  if (promoDiscount > 0) {
    discRow.classList.remove('hidden');
    document.getElementById('sum-discount').textContent = `- ${formatEuro(discountVal)}`;
  } else {
    discRow.classList.add('hidden');
  }

  document.getElementById('sum-total').textContent = formatEuro(grandTotal);
}

document.querySelectorAll('input[name="deliveryType"]').forEach(radio => {
  radio.addEventListener('change', () => {
    const addrRow = document.getElementById('address-row');
    const addrInput = document.getElementById('cust-address');
    if (radio.value === 'pickup') {
      addrRow.classList.add('hidden');
      addrInput.required = false;
    } else {
      addrRow.classList.remove('hidden');
      addrInput.required = true;
    }
    renderCheckoutSummary();
  });
});

document.querySelectorAll('input[name="payMethod"]').forEach(radio => {
  radio.addEventListener('change', () => {
    const cardBox = document.getElementById('card-details-box');
    cardBox.classList.toggle('hidden', radio.value !== 'card');
  });
});

document.getElementById('apply-promo-btn').addEventListener('click', () => {
  const code = document.getElementById('promo-input').value.trim().toUpperCase();
  const msg = document.getElementById('promo-msg');
  if (code === 'BRASA10') {
    promoDiscount = 0.10;
    msg.style.color = '#1e7e48';
    msg.textContent = 'Codice BRASA10 applicato: 10% di sconto!';
  } else {
    promoDiscount = 0;
    msg.style.color = '#e6481e';
    msg.textContent = 'Codice non valido. Prova BRASA10.';
  }
  renderCheckoutSummary();
});

document.getElementById('checkout-form').addEventListener('submit', (e) => {
  e.preventDefault();
  if (cart.length === 0) {
    alert('Aggiungi almeno un prodotto al carrello prima di confermare.');
    return;
  }

  const name = document.getElementById('cust-name').value;
  const orderCode = Math.floor(1000 + Math.random() * 9000);
  document.querySelector('.checkout-grid').classList.add('hidden');
  const confirmedBox = document.getElementById('order-confirmed-box');
  confirmedBox.classList.remove('hidden');
  document.getElementById('confirmed-summary-text').textContent =
    `Ordine #BC-${orderCode} intestato a ${name}. Tempo stimato di preparazione: 18 minuti.`;

  cart = [];
  promoDiscount = 0;
  updateCartUI();
});

document.getElementById('new-order-btn').addEventListener('click', () => {
  document.querySelector('.checkout-grid').classList.remove('hidden');
  document.getElementById('order-confirmed-box').classList.add('hidden');
  switchPage('menu');
});

document.getElementById('close-customizer').addEventListener('click', () => {
  document.getElementById('customizer-modal').classList.add('hidden');
});
document.getElementById('close-customizer-bg').addEventListener('click', () => {
  document.getElementById('customizer-modal').classList.add('hidden');
});

document.getElementById('open-allergen-guide').addEventListener('click', () => {
  document.getElementById('allergen-modal').classList.remove('hidden');
});
document.getElementById('banner-allergen-btn').addEventListener('click', () => {
  document.getElementById('allergen-modal').classList.remove('hidden');
});
document.getElementById('close-allergen').addEventListener('click', () => {
  document.getElementById('allergen-modal').classList.add('hidden');
});
document.getElementById('close-allergen-bg').addEventListener('click', () => {
  document.getElementById('allergen-modal').classList.add('hidden');
});

document.getElementById('open-cart-btn').addEventListener('click', () => {
  document.getElementById('cart-drawer').classList.remove('hidden');
});
document.getElementById('close-cart').addEventListener('click', () => {
  document.getElementById('cart-drawer').classList.add('hidden');
});
document.getElementById('close-cart-bg').addEventListener('click', () => {
  document.getElementById('cart-drawer').classList.add('hidden');
});

document.getElementById('go-checkout-btn').addEventListener('click', () => {
  document.getElementById('cart-drawer').classList.add('hidden');
  switchPage('checkout');
});

updateLiveStoreStatus();
renderHomeFeatured();
renderMenuGrid();
updateCartUI();