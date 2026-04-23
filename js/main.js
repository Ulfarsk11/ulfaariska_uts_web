let products = [];

// ambil data produk
fetch("./data/products.json")
  .then(res => res.json())
  .then(data => {
    products = data;
    displayProducts(products);
  })
  .catch(err => console.error("Gagal load produk:", err));

function displayProducts(data) {
  const list = document.getElementById("product-list");
  if (!list) return;

  list.innerHTML = "";

  data.forEach(p => {
    list.innerHTML += `
      <div class="bg-white p-3 rounded shadow transform hover:scale-105 hover:shadow-xl transition duration-300">
        <img src="${p.image}" class="h-40 w-full object-cover rounded" alt="${p.name}">
        <h2 class="font-bold mt-2">${p.name}</h2>
        <p class="text-gray-500">Rp ${p.price}</p>
        <button onclick="addToCart(${p.id})"
          class="bg-pink-400 text-white px-2 py-1 mt-2 rounded w-full">
          Tambah ke Cart
        </button>
      </div>
    `;
  });
}

// search produk
const searchInput = document.getElementById("search");

if (searchInput) {
  searchInput.addEventListener("input", function () {
    let keyword = this.value.toLowerCase();
    let filtered = products.filter(p =>
      p.name.toLowerCase().includes(keyword)
    );
    displayProducts(filtered);
  });
}

// tambah ke cart
function addToCart(id) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  let item = cart.find(i => i.id === id);

  if (item) {
    item.qty++;
  } else {
    cart.push({ id, qty: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  alert("Berhasil ditambahkan ke cart!");
}