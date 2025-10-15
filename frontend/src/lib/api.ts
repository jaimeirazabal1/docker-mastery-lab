export async function fetchUsers(): Promise<any[]> {
  const res = await fetch('/api/users');
  if (!res.ok) throw new Error('Error al cargar usuarios');
  return res.json();
}

export async function createUser(data: { name: string; email: string }): Promise<any> {
  const res = await fetch('/api/users', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Error al crear usuario');
  return res.json();
}

