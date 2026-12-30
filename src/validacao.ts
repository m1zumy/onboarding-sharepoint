export type Colaborador = {
  linha: number;
  nome: string;
  cpf: string;
  email: string;
  cargo: string;
  admissao: string;
  departamento: string;
  telefone: string;
};

const calcularDigito = (numeros: string) => {
  let soma = 0
  let peso = numeros.length + 1

  for (const numero of numeros) {
    soma += Number(numero) * peso
    peso--;
  }

  const resto = (soma * 10) % 11
  return resto === 10 ? 0 : resto
};

export const cpfValido = (cpf: string) => {
  if (cpf.length !== 11) return false;
  if (cpf === cpf.charAt(0).repeat(11)) return false;

  const digito1 = calcularDigito(cpf.slice(0, 9))
  const digito2 = calcularDigito(cpf.slice(0, 10))

  return cpf.endsWith(`${digito1}${digito2}`)
}

export const emailValido = (email: string) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export const dataValida = (data: string) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(data)) return false;

  const convertida = new Date(`${data}T00:00:00Z`);
  if (Number.isNaN(convertida.getTime())) return false;

  return convertida.toISOString().slice(0, 10) === data;
};

export const validar = (colaborador: Colaborador) => {
  const erros: string[] = [];

  if (colaborador.nome === "") erros.push("nome vazio");
  if (!cpfValido(colaborador.cpf)) erros.push("CPF inválido");
  if (!emailValido(colaborador.email)) erros.push("e-mail inválido");
  if (colaborador.cargo.trim() === "") erros.push("cargo vazio");
  if (!dataValida(colaborador.admissao)) erros.push("data inválida");

  return erros;
};