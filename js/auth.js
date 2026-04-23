// Ambil data user dari LocalStorage
function getUsers() {
  return JSON.parse(localStorage.getItem("users")) || [];
}

// REGISTER
function register() {
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  let users = getUsers();

  // Validasi email unik
  let exist = users.find(u => u.email === email);
  if (exist) {
    alert("Email sudah digunakan!");
    return;
  }

  // Validasi password
  if (password.length < 6) {
    alert("Password minimal 6 karakter!");
    return;
  }

  // Simpan user
  users.push({ name, email, password });
  localStorage.setItem("users", JSON.stringify(users));

  alert("Register berhasil!");
  window.location.href = "login.html";
}

// LOGIN
function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  let users = getUsers();

  let user = users.find(u => u.email === email && u.password === password);

  if (!user) {
    alert("Email atau password salah!");
    return;
  }

  // Simpan session login
  localStorage.setItem("currentUser", JSON.stringify(user));

  alert("Login berhasil!");
  window.location.href = "index.html";
}