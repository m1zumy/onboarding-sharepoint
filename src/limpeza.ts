export const limparNome = (nome: string) => {
  const minusculas = ["da", "de", "do", "das", "dos"];
  const palavras = nome.trim().toLowerCase().split(/\s+/);
  const prontas: string[] = [];

  for (const palavra of palavras) {
    if (minusculas.includes(palavra)) {
      prontas.push(palavra);
    }
    else {
      prontas.push(palavra.charAt(0).toUpperCase() + palavra.slice(1))
    }
  }

  return prontas.join(" ");
}

export const limparCpf = (cpf: string) => {
  const numeros = cpf.replace(/\D/g, "")
  if (numeros === "") return "";
  return numeros.padStart(11, "0")
}

export const limparEmail = (email: string) => {
  return email.trim().toLowerCase()
}

export const limparData = (data: string) => {
  const texto = data.trim()
  if (texto.includes("-")) return texto

  const partes = texto.split("/")
  if (partes.length !== 3) return ""

  const [dia, mes, ano] = partes
  return `${ano}-${mes.padStart(2, "0")}-${dia.padStart(2, "0")}`
}