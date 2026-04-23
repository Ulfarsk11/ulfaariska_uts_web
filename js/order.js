function checkout() {
  let name = document.getElementById("name").value;
  let phone = document.getElementById("phone").value;
  let address = document.getElementById("address").value;

  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let user = JSON.parse(localStorage.getItem("currentUser"));

  if (cart.length === 0) {
    alert("Cart kosong!");
    return;
  }

  if (!name || !phone || !address) {
    alert("Semua field harus diisi!");
    return;
  }

  let orders = JSON.parse(localStorage.getItem("orders")) || [];

  let order = {
    id: "TRX" + Date.now(),
    user: user.email,
    items: cart,
    name,
    phone,
    address,
    date: new Date().toLocaleString()
  };

  orders.push(order);

  localStorage.setItem("orders", JSON.stringify(orders));

  // kosongkan cart
  localStorage.removeItem("cart");

  alert("Checkout berhasil!");
  window.location.href = "orders.html";
}

function displayOrders() {
  let orders = JSON.parse(localStorage.getItem("orders")) || [];
  let user = JSON.parse(localStorage.getItem("currentUser"));

  let list = document.getElementById("order-list");
  list.innerHTML = "";

  let userOrders = orders.filter(o => o.user === user.email);

  if (userOrders.length === 0) {
    list.innerHTML = "<p>Belum ada transaksi</p>";
    return;
  }

  userOrders.forEach(o => {
    list.innerHTML += `
      <div class="bg-white p-4 mb-3 rounded shadow">
        <h2 class="font-bold">ID: ${o.id}</h2>
        <p class="text-sm">${o.date}</p>
        <p class="mt-2">Nama: ${o.name}</p>
        <p>No HP: ${o.phone}</p>
        <p>Alamat: ${o.address}</p>
        <p class="mt-2 text-pink-400 font-bold">
          Total Item: ${o.items.length}
        </p>
      </div>
    `;
  });
}