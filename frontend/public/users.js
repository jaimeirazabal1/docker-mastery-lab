async function fetchUsers() {
  const res = await fetch("/api/users");
  if (!res.ok) throw new Error("Error al cargar usuarios");
  return res.json();
}

async function createUser(data) {
  const res = await fetch("/api/users", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    let message = "Error al crear usuario";
    try {
      const body = await res.json();
      if (body && (body.message || body.error)) {
        message = body.message || body.error;
      }
    } catch (_) {
      // ignore JSON parse errors
    }
    throw new Error(message);
  }
  return res.json();
}

const usersList = document.getElementById("users");
const form = document.getElementById("user-form");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");

async function load() {
  if (!usersList) return;
  usersList.innerHTML = "<li>Cargando...</li>";
  try {
    const data = await fetchUsers();
    usersList.innerHTML = "";
    data.forEach((u) => {
      const li = document.createElement("li");
      li.textContent = `${u.id} · ${u.name} · ${u.email}`;
      usersList.appendChild(li);
    });
    if (data.length === 0) usersList.innerHTML = "<li>Sin usuarios</li>";
  } catch (e) {
    usersList.innerHTML = "<li>Error al cargar usuarios</li>";
  }
}

if (form && nameInput && emailInput) {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    try {
      await createUser({ name: nameInput.value, email: emailInput.value });
      nameInput.value = "";
      emailInput.value = "";
      await load();
    } catch (e) {
      alert(e.message || "Error al crear usuario");
    }
  });
}

load();
