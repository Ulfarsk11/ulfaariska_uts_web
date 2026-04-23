let cart = JSON.parse(localStorage.getItem("cart")) || [];
let products = [];

// Ambil data produk
fetch("data/products.json")
  .then(res => res.json())
  .then(data => {
    products = data;
    displayCart();
  });

function displayCart() {
  const list = document.getElementById("cart-list");
  const totalEl = document.getElementById("total");

  list.innerHTML = "";
  let total = 0;

  cart.forEach(item => {
    let product = products.find(p => p.id === item.id);

    let subtotal = product.price * item.qty;
    total += subtotal;

    list.innerHTML += `
      <div class="bg-white p-3 mb-2 rounded shadow flex justify-between items-center">
        
        <div>
          <h2 class="font-bold">${product.name}</h2>
          <p>Rp ${product.price}</p>
        </div>

        <div class="flex items-center gap-2">
          <button onclick="updateQty(${item.id}, -1)" class="bg-gray-200 px-2">-</button>
          <span>${item.qty}</span>
          <button onclick="updateQty(${item.id}, 1)" class="bg-gray-200 px-2">+</button>
        </div>

        <div>
          <p class="text-pink-500">Rp ${subtotal}</p>
          <button onclick="removeItem(${item.id})" class="text-red-400 text-sm">
            Hapus
          </button>
        </div>

      </div>
    `;
  });

  totalEl.innerText = total;
}

// Update jumlah
function updateQty(id, change) {
  let item = cart.find(i => i.id === id);
  item.qty += change;

  if (item.qty <= 0) {
    cart = cart.filter(i => i.id !== id);
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  displayCart();
}

// Hapus item
function removeItem(id) {
  cart = cart.filter(i => i.id !== id);
  localStorage.setItem("cart", JSON.stringify(cart));
  displayCart();
}