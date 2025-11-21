const API_URL = "http://localhost:3000";

const getToken = () => localStorage.getItem("token");

async function login() {
  const emailInput = document.getElementById("loginEmail");
  const passInput = document.getElementById("loginPass");

  if (!emailInput || !passInput) return;

  const email = emailInput.value;
  const password = passInput.value;

  try {
    const res = await fetch(`${API_URL}/admin/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });

    const data = await res.json();

    if (res.ok && data.token) {
      localStorage.setItem("token", data.token);
      alert("Login Berhasil!");
      window.location.href = "users.html";
    } else {
      alert("Login Gagal: " + (data.message || "Cek email/password"));
    }
  } catch (err) {
    console.error(err);
    alert("Gagal koneksi ke server");
  }
}

async function registerAdmin() {
  const emailInput = document.getElementById("regEmail");
  const passInput = document.getElementById("regPass");

  if (!emailInput.value || !passInput.value) {
    return alert("Email dan Password harus diisi!");
  }

  try {
    const res = await fetch(`${API_URL}/admin/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: emailInput.value,
        password: passInput.value
      })
    });

    const data = await res.json();

    if (res.ok) {
      alert("Register Berhasil! Silakan Login.");
      window.location.href = "login.html";
    } else {
      alert("Gagal: " + data.message);
    }
  } catch (err) {
    console.error(err);
    alert("Error connecting to server");
  }
}

async function createUser() {
  const firstInput = document.getElementById("first");
  const lastInput = document.getElementById("last");
  const emailInput = document.getElementById("email");

  const token = getToken();
  if (!token) {
    alert("Anda belum login! Silakan login kembali.");
    window.location.href = "login.html";
    return;
  }

  try {
    const body = {
      first_name: firstInput.value,
      last_name: lastInput.value,
      email: emailInput.value
    };

    const res = await fetch(`${API_URL}/users`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      },
      body: JSON.stringify(body)
    });

    const data = await res.json();

    if (res.ok) {
      alert("User berhasil dibuat!");
      firstInput.value = "";
      lastInput.value = "";
      emailInput.value = "";
      loadUsers();
    } else {
      alert("Gagal membuat user: " + JSON.stringify(data));
    }
  } catch (err) {
    console.error(err);
    alert("Terjadi kesalahan.");
  }
}

async function loadUsers() {
  const token = getToken();
  if (!token) return;

  try {
    const res = await fetch(`${API_URL}/users`, {
      headers: {
        "Authorization": `Bearer ${token}`
      }
    });

    const data = await res.json();
    const list = document.getElementById("userList");

    if (list) {
      list.innerHTML = "";
      if (Array.isArray(data)) {
        data.forEach(u => {
          const li = document.createElement("li");
          li.style.color = "#e0e0e0";
          li.innerHTML = `
            <span><b>${u.first_name} ${u.last_name}</b></span>
            <span style="color: #a0a0a0; font-size: 0.9em;">(${u.email})</span>
          `;
          list.appendChild(li);
        });
      }
    }
  } catch (err) {
    console.error(err);
  }
}

async function generateKey() {
  const userIdInput = document.getElementById("apiUserId");
  const dateInput = document.getElementById("apiDate");
  const resultBox = document.getElementById("keyResult");

  const token = getToken();
  if (!token) {
    alert("Anda belum login!");
    window.location.href = "login.html";
    return;
  }

  try {
    const res = await fetch(`${API_URL}/apikey`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      },
      body: JSON.stringify({
        user_id: userIdInput.value,
        out_of_date: dateInput.value
      })
    });

    const data = await res.json();

    if (resultBox) {
      resultBox.innerText = JSON.stringify(data, null, 2);
    }

    if (res.ok) {
      alert("API Key berhasil digenerate!");
    }

  } catch (err) {
    console.error(err);
    if (resultBox) resultBox.innerText = "Error generating key.";
  }
}