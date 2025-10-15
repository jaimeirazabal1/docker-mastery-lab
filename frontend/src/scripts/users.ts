import { fetchUsers, createUser } from '../lib/api';

const usersList = document.getElementById('users') as HTMLUListElement | null;
const form = document.getElementById('user-form') as HTMLFormElement | null;
const nameInput = document.getElementById('name') as HTMLInputElement | null;
const emailInput = document.getElementById('email') as HTMLInputElement | null;

async function load(): Promise<void> {
  if (!usersList) return;
  usersList.innerHTML = '<li>Cargando...</li>';
  try {
    const data = await fetchUsers();
    usersList.innerHTML = '';
    for (const user of data) {
      const li = document.createElement('li');
      li.textContent = `${user.id} · ${user.name} · ${user.email}`;
      usersList.appendChild(li);
    }
    if (data.length === 0) usersList.innerHTML = '<li>Sin usuarios</li>';
  } catch (e) {
    usersList.innerHTML = '<li>Error al cargar usuarios</li>';
  }
}

if (form && nameInput && emailInput) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    try {
      await createUser({ name: nameInput.value, email: emailInput.value });
      nameInput.value = '';
      emailInput.value = '';
      await load();
    } catch (e) {
      alert('Error al crear usuario');
    }
  });
}

void load();


