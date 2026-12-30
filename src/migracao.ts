import { readFileSync } from "node:fs";
import { limparCpf, limparData, limparEmail, limparNome } from "./limpeza.ts";

type Colaborador = {
  nome: string;
  cpf: string;
  email: string;
  cargo: string;
  admissao: string;
  departamento: string;
  telefone: string;
};

const lerPlanilha = (caminho: string) => {
  const texto = readFileSync(caminho, "utf-8")
  const linhas = texto.trim().split(/\r?\n/)
  const colaboradores: Colaborador[] = [];


  for (const linha of linhas.slice(1)) {
    const colunas = linha.split(";")
    if (linha.replaceAll(";", "").trim() === "") continue;
    
    colaboradores.push({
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

console.table(lerPlanilha("dados/empresa-a.csv"))