const BASE_URL = 'http://localhost:8000/api/v1';
export async function acessar(email, password) {
  const formData = new FormData();
  formData.append('email', email);
  formData.append('password', password);

  const response = await fetch(`${BASE_URL}/acessar`, {
    method: 'POST',
    body: formData,
  });

  return response.json();
}
export async function registrar(email, dt_nascimento, password) {
  const formData = new FormData();
  formData.append('email', email);
  formData.append('dt_nascimento', dt_nascimento);
  formData.append('password', password);

  const response = await fetch(`${BASE_URL}/registrar`, {
    method: 'POST',
    body: formData,
  });

  return response.json();
}

export async function listarUsuarios(email) {
  const response = await fetch(`${BASE_URL}/listagemUsuarios`, {
    method: 'GET',
    headers: {
      'X-User-Email': email,
    },
  });

  return response.json();
}