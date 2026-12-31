import { banco, gravar } from "./banco.ts"
import { readFileSync } from "node:fs";
import { limparCpf, limparData, limparEmail, limparNome } from "./limpeza.ts";
import { validar, type Colaborador } from "./validacao.ts";

const lerPlanilha = (caminho: string) => {
  const texto = readFileSync(caminho, "utf-8")
  const linhas = texto.trim().split(/\r?\n/)
  const colaboradores: Colaborador[] = [];


  for (let i = 1; i < linhas.length ; i++) {
    const linha = linhas[i]
    if (linha.replaceAll(";", "").trim() === "") continue;
    const colunas = linha.split(";")
    
    colaboradores.push({
      linha: i + 1,
      nome: limparNome(colunas[0] ?? ""),
      cpf: limparCpf(colunas[1] ?? ""),
      email: limparEmail(colunas[2] ?? ""),
      cargo: colunas[3] ?? "",
      admissao: limparData(colunas[4] ?? ""),
      departamento: colunas[5] ?? "",
      telefone: colunas[6] ?? "",
    })
  }

  return colaboradores;
  
};

const separar = (colaboradores: Colaborador[]) => {

  const aprovados: Colaborador[] = []
  const rejeitados: { linha: number; nome: string; erros: string }[] = []
  const cpfsVistos: string[] = []

  for (const colaborador of colaboradores) {
    const erros = validar(colaborador)
    if (cpfsVistos.includes(colaborador.cpf)) erros.push("cpf repetido")

    if (erros.length > 0) {
      rejeitados.push({
        linha: colaborador.linha,
        nome: colaborador.nome,
        erros: erros.join(", "),
      })
      continue
    }

    cpfsVistos.push(colaborador.cpf);
    aprovados.push(colaborador)
  }

  return { aprovados, rejeitados }
}

const cliente = process.argv[2]
if (!cliente) throw new Error("faltou o cliente, ex: empresa-a")

const { aprovados, rejeitados } = separar(lerPlanilha(`dados/${cliente}.csv`))

console.log(`Aprovados: ${aprovados.length}`)
console.log(`Rejeitados: ${rejeitados.length}`)
console.table(rejeitados)

await gravar(cliente, aprovados)
await banco.end()
console.log("Gravados no banco!")