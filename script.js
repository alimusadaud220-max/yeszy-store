// Data Katalog Produk YESZY
const PRODUCTS = [
  {
    id: 'ysz-01',
    name: 'YESZY Heavyweight Boxy Tee — Obsidian',
    category: 'Atasan',
    price: 349000,
    badge: 'BEST SELLER',
    image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=800&q=80',
    description: 'Kaos potongan boxy oversized dengan kerah rib tebal. Menggunakan material 100% katun combed 300gsm dengan efek garment-washed hitam pekat.',
    specs: ['Material: 100% Heavy Cotton 300 GSM', 'Potongan: Boxy Oversized Fit', 'Detail: Bordir tonal YESZY di dada kiri']
  },
  {
    id: 'ysz-02',
    name: 'YESZY Essential Zip Hoodie — Charcoal',
    category: 'Outer',
    price: 789000,
    badge: 'SEASON 04',
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=800&q=80',
    description: 'Hoodie ritsleting dua arah (double-zip) dengan siluet drop-shoulder dan tudung berlapis ganda tanpa tali untuk tampilan bersih.',
    specs: ['Material: French Terry Fleece 460 GSM', 'Ritsleting: YKK Metal Two-Way Zipper', 'Perawatan: Cuci air dingin, jangan disetrika langsung']
  },
  {
    id: 'ysz-03',
    name: 'YESZY Tactical Parachute Cargo — Onyx',
    category: 'Celana',
    price: 699000,
    badge: 'LIMITED',
    image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=800&q=80',
    description: 'Celana cargo berpotongan lebar dengan 6 saku fungsional dan tali serut elastis di bagian pergelangan kaki untuk pengaturan siluet.',
    specs: ['Material: Crinkle Nylon Water-Repellent', 'Pinggang: Karet elastis + tali internal', 'Detail: Adjustable ankle toggle']
  },
  {
    id: 'ysz-04',
    name: 'YESZY Studio Bomber Jacket — Matte Black',
    category: 'Outer',
    price: 949000,
    badge: 'ARCHIVE',
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=80',
    description: 'Jaket bomber struktural dengan lapisan satin halus di bagian dalam dan kerah rib rajut padat.',
    specs: ['Material: Matte Twill Shell + Satin Lining', 'Saku: 2 saku flap depan + 1 saku lengan', 'Potongan: Cropped Boxy Fit']
  },
  {
    id: 'ysz-05',
    name: 'YESZY Monogram Crewneck — Ash Grey',
    category: 'Atasan',
    price: 579000,
    badge: '',
    image: 'https://images.unsplash.com/photo-1578587018452-892bacefd3f2?auto=format&fit=crop&w=800&q=80',
    description: 'Sweatshirt crewneck bergaya vintage wash dengan logo YESZY timbul (puff-print) monokrom di bagian punggung.',
    specs: ['Material: 100% Cotton Fleece 420 GSM', 'Finishing: Enzyme Acid Wash', 'Potongan: Relaxed Drop Shoulder']
  },
  {
    id: 'ysz-06',
    name: 'YESZY Wide-Leg Raw Denim — Washed Black',
    category: 'Celana',
    price: 759000,
    badge: 'NEW DROP',
    image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=800&q=80',
    description: 'Celana denim 14oz dengan potongan kaki lurus lebar yang jatuh sempurna di atas sneakers.',
    specs: ['Material: 14oz Non-Stretch Bull Denim', 'Hardware: Kancing & rivet logam matte', 'Potongan: Wide Straight Leg']
  },
  {
    id: 'ysz-07',
    name: 'YESZY Nylon Crossbody Sling — Stealth',
    category: 'Aksesori',
    price: 329000,
    badge: '',
    image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=80',
    description: 'Tas selempang minimalis tahan air dengan kompartemen tersembunyi dan gesper magnetik rilis cepat.',
    specs: ['Material: Ballistic Cordura Nylon 1000D', 'Kapasitas: 3.5 Liter', 'Strap: Adjustable seatbelt webbing']
  },
  {
    id: 'ysz-08',
    name: 'YESZY Distressed Dad Cap — Pitch Black',
    category: 'Aksesori',
    price: 249000,
    badge: 'RESTOCK',
    image: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=800&q=80',
    description: 'Topi 6-panel berbahan katun twill washed dengan bordir logo YESZY 3D dan pengait logam di bagian belakang.',
    specs: ['Material: 100% Brushed Cotton Twill', 'Ukuran: All Size (Adjustable strap)', 'Detail: Bordir 3D hitam tonal']
  }
];

const SIZES = ['S', 'M', 'L', 'XL'];

// State Aplikasi
let activeCategory = 'Semua';
let searchQuery = '';
let sortBy = 'featured';
let selectedCardSizes = {}; // Menyimpan ukuran terpilih per kartu produk
let cart = JSON.parse(localStorage.getItem('yeszy_cart')) || [];

// Inisialisasi ukuran default 'L' untuk setiap produk
PRODUCTS.forEach(p => {
  selectedCardSizes[p.id] = 'L';
});

// Format Rupiah
function formatIDR(amount) {
  return 'Rp ' + amount.toLocaleString('id-ID');
}

// Render Katalog Produk
function renderProducts() {
  const grid = document.getElementById('productGrid');
  const emptyState = document.getElementById('emptyState');
  const counter = document.getElementById('productCounter');
  const title = document.getElementById('catalogTitle');

  // Filter kategori & pencarian
  let filtered = PRODUCTS.filter(product => {
    const matchCategory = activeCategory === 'Semua' || product.category === activeCategory;
    const matchSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        product.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCategory && matchSearch;
  });

  // Pengurutan
  if (sortBy === 'price-asc') {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sortBy === 'price-desc') {
    filtered.sort((a, b) => b.price - a.price);
  } else if (sortBy === 'name-asc') {
    filtered.sort((a, b) => a.name.localeCompare(b.name));
  }

  title.textContent = activeCategory === 'Semua' ? 'SEMUA KOLEKSI' : `KOLEKSI ${activeCategory.toUpperCase()}`;
  counter.textContent = `Menampilkan ${filtered.length} produk`;

  if (filtered.length === 0) {
    grid.innerHTML = '';
    emptyState.classList.remove('hidden');
    return;
  }

  emptyState.classList.add('hidden');
  grid.innerHTML = filtered.map(product => {
    const currentSize = selectedCardSizes[product.id] || 'L';
    const badgeHTML = product.badge ? `<span class="product-badge">${product.badge}</span>` : '';

    const sizeButtonsHTML = SIZES.map(size => `
      <button 
        type="button" 
        class="size-chip ${currentSize === size ? 'selected' : ''}" 
        onclick="selectCardSize('${product.id}', '${size}')"
      >${size}</button>
    `).join('');

    return `
      <article class="product-card">
        <div class="product-image-wrap" onclick="openProductModal('${product.id}')">
          ${badgeHTML}
          <img src="${product.image}" alt="${product.name}" loading="lazy" />
          <button type="button" class="quick-view-btn">Detail Produk</button>
        </div>
        <div class="product-info">
          <span class="product-category">${product.category}</span>
          <h3 class="product-name" onclick="openProductModal('${product.id}')">${product.name}</h3>
          <div class="product-price">${formatIDR(product.price)}</div>
          <div class="card-size-selector" aria-label="Pilih ukuran">
            ${sizeButtonsHTML}
          </div>
          <button type="button" class="add-cart-btn" onclick="addToCart('${product.id}', selectedCardSizes['${product.id}'])">
            + Tambah ke Keranjang
          </button>
        </div>
      </article>
    `;
  }).join('');
}

// Pilih Ukuran di Kartu Produk
function selectCardSize(productId, size) {
  selectedCardSizes[productId] = size;
  renderProducts();
}

// Filter Berdasarkan Kategori
function filterByCategory(category) {
  activeCategory = category;

  document.querySelectorAll('.nav-btn, .pill').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.category === category);
  });

  renderProducts();
}

function resetFilters() {
  activeCategory = 'Semua';
  searchQuery = '';
  sortBy = 'featured';
  document.getElementById('searchInput').value = '';
  document.getElementById('sortSelect').value = 'featured';
  filterByCategory('Semua');
}

// Modal Detail Produk
function openProductModal(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  let modalSelectedSize = selectedCardSizes[product.id] || 'L';
  const backdrop = document.getElementById('productModalBackdrop');
  const content = document.getElementById('productModalContent');

  function renderModalContent() {
    const specsHTML = product.specs.map(spec => `<li>• ${spec}</li>`).join('');
    const sizesHTML = SIZES.map(size => `
      <button 
        type="button" 
        class="modal-size-btn ${modalSelectedSize === size ? 'selected' : ''}" 
        data-modal-size="${size}"
      >${size}</button>
    `).join('');

    content.innerHTML = `
      <div class="modal-img-box">
        <img src="${product.image}" alt="${product.name}" />
      </div>
      <div class="modal-details">
        <span class="product-category">${product.category}</span>
        <h2>${product.name}</h2>
        <div class="modal-price">${formatIDR(product.price)}</div>
        <p class="modal-desc">${product.description}</p>
        <ul class="modal-specs">${specsHTML}</ul>
        <span class="size-label">Pilih Ukuran: <strong>${modalSelectedSize}</strong></span>
        <div class="modal-size-grid">${sizesHTML}</div>
        <button type="button" class="btn btn-black btn-full" id="modalAddToCartBtn">
          Tambah ke Keranjang — ${formatIDR(product.price)}
        </button>
      </div>
    `;

    content.querySelectorAll('.modal-size-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        modalSelectedSize = btn.dataset.modalSize;
        selectedCardSizes[product.id] = modalSelectedSize;
        renderProducts();
        renderModalContent();
      });
    });

    document.getElementById('modalAddToCartBtn').addEventListener('click', () => {
      addToCart(product.id, modalSelectedSize);
      closeProductModal();
    });
  }

  renderModalContent();
  backdrop.classList.remove('hidden');
}

function closeProductModal() {
  document.getElementById('productModalBackdrop').classList.add('hidden');
}

// Manajemen Keranjang Belanja
function saveCart() {
  localStorage.setItem('yeszy_cart', JSON.stringify(cart));
  updateCartUI();
}

function addToCart(productId, size = 'L') {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const existingIndex = cart.findIndex(item => item.productId === productId && item.size === size);
  if (existingIndex > -1) {
    cart[existingIndex].qty += 1;
  } else {
    cart.push({
      productId: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      size: size,
      qty: 1
    });
  }

  saveCart();
  showToast(`"${product.name}" (${size}) ditambahkan ke keranjang.`);
}

function updateItemQty(index, delta) {
  if (!cart[index]) return;
  cart[index].qty += delta;
  if (cart[index].qty <= 0) {
    cart.splice(index, 1);
  }
  saveCart();
}

function removeCartItem(index) {
  cart.splice(index, 1);
  saveCart();
}

function updateCartUI() {
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  const shipping = subtotal === 0 ? 0 : (subtotal >= 1000000 ? 0 : 25000);
  const total = subtotal + shipping;

  document.getElementById('cartCount').textContent = totalItems;
  document.getElementById('drawerCartCount').textContent = totalItems;
  document.getElementById('cartSubtotal').textContent = formatIDR(subtotal);
  document.getElementById('cartShipping').textContent = subtotal === 0 ? 'Rp 0' : (shipping === 0 ? 'GRATIS' : formatIDR(shipping));
  document.getElementById('cartTotal').textContent = formatIDR(total);

  const container = document.getElementById('cartItemsContainer');
  const checkoutBtn = document.getElementById('proceedCheckoutBtn');

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="cart-empty-msg">
        <p>Keranjang belanja YESZY Anda masih kosong.</p>
      </div>
    `;
    checkoutBtn.disabled = true;
    checkoutBtn.style.opacity = '0.5';
    toggleCheckoutForm(false);
    return;
  }

  checkoutBtn.disabled = false;
  checkoutBtn.style.opacity = '1';

  container.innerHTML = cart.map((item, idx) => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}" />
      <div class="cart-item-info">
        <div>
          <div class="cart-item-top">
            <span class="cart-item-title">${item.name}</span>
            <button type="button" class="remove-item-btn" onclick="removeCartItem(${idx})">Hapus</button>
          </div>
          <div class="cart-item-meta">Ukuran: <strong>${item.size}</strong></div>
        </div>
        <div class="cart-item-bottom">
          <div class="qty-control">
            <button type="button" onclick="updateItemQty(${idx}, -1)">−</button>
            <span>${item.qty}</span>
            <button type="button" onclick="updateItemQty(${idx}, 1)">+</button>
          </div>
          <strong>${formatIDR(item.price * item.qty)}</strong>
        </div>
      </div>
    </div>
  `).join('');
}

// Buka/Tutup Drawer Keranjang
function openCartDrawer() {
  document.getElementById('cartDrawer').classList.add('open');
  document.getElementById('cartBackdrop').classList.remove('hidden');
}

function closeCartDrawer() {
  document.getElementById('cartDrawer').classList.remove('open');
  document.getElementById('cartBackdrop').classList.add('hidden');
  toggleCheckoutForm(false);
}

function toggleCheckoutForm(show) {
  const checkoutSec = document.getElementById('checkoutSection');
  const cartBody = document.getElementById('cartItemsContainer');
  const proceedBtn = document.getElementById('proceedCheckoutBtn');

  if (show && cart.length > 0) {
    checkoutSec.classList.remove('hidden');
    cartBody.classList.add('hidden');
    proceedBtn.classList.add('hidden');
  } else {
    checkoutSec.classList.add('hidden');
    cartBody.classList.remove('hidden');
    proceedBtn.classList.remove('hidden');
  }
}

// Proses Checkout
function processCheckout(e) {
  e.preventDefault();
  if (cart.length === 0) return;

  const name = document.getElementById('custName').value.trim();
  const phone = document.getElementById('custPhone').value.trim();
  const address = document.getElementById('custAddress').value.trim();
  const payment = document.getElementById('custPayment').value;

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  const shipping = subtotal >= 1000000 ? 0 : 25000;
  const total = subtotal + shipping;
  const orderNumber = 'YSZ-' + Math.floor(100000 + Math.random() * 900000);

  document.getElementById('orderReceiptText').textContent = 
    `Pesanan Anda dengan nomor resi #${orderNumber} sedang diproses oleh tim gudang YESZY.`;

  document.getElementById('orderReceiptDetails').innerHTML = `
    <strong>Penerima:</strong> ${name} (${phone})<br />
    <strong>Alamat:</strong> ${address}<br />
    <strong>Pembayaran:</strong> ${payment}<br />
    <strong>Total Tagihan:</strong> ${formatIDR(total)}
  `;

  // Kosongkan keranjang setelah berhasil
  cart = [];
  saveCart();
  document.getElementById('checkoutForm').reset();
  closeCartDrawer();
  document.getElementById('orderSuccessBackdrop').classList.remove('hidden');
}

function closeOrderSuccess() {
  document.getElementById('orderSuccessBackdrop').classList.add('hidden');
}

// Newsletter & Toast
function handleNewsletter(e) {
  e.preventDefault();
  e.target.reset();
  showToast('Terima kasih! Email Anda terdaftar untuk akses awal YESZY.');
}

let toastTimer;
function showToast(message) {
  const toast = document.getElementById('toastNotification');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
}

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
  renderProducts();
  updateCartUI();

  // Filter kategori dari Navbar & Mobile Pills
  document.querySelectorAll('.nav-btn, .pill').forEach(btn => {
    btn.addEventListener('click', () => filterByCategory(btn.dataset.category));
  });

  // Pencarian Real-time
  document.getElementById('searchInput').addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderProducts();
  });

  // Pengurutan Harga/Nama
  document.getElementById('sortSelect').addEventListener('change', (e) => {
    sortBy = e.target.value;
    renderProducts();
  });

  // Kontrol Drawer & Modal
  document.getElementById('openCartBtn').addEventListener('click', openCartDrawer);
  document.getElementById('closeCartBtn').addEventListener('click', closeCartDrawer);
  document.getElementById('cartBackdrop').addEventListener('click', closeCartDrawer);
  document.getElementById('closeProductModal').addEventListener('click', closeProductModal);
  document.getElementById('productModalBackdrop').addEventListener('click', (e) => {
    if (e.target.id === 'productModalBackdrop') closeProductModal();
  });
});
