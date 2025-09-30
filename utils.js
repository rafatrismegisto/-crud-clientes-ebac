export function validarEmail(email) {
  return /\S+@\S+\.\S+/.test(email);
}

export function validarNome(nome) {
  return nome.trim().length > 0;
}