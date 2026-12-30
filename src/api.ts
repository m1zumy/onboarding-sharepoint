import Fastify from "fastify"
import { listar } from "./banco.ts"

const app = Fastify({ logger: true })

const mascararCpf = (cpf: string) => {
  return `***-***-${cpf.slice(6, 9)}-**`
}

app.get<{ Params: { cliente: string } }>("/clientes/:cliente/colaboradores", async (req) => {
  const colaboradores = await listar(req.params.cliente)
  const resposta = []

  for (const c of colaboradores) {
    resposta.push({ ...c, cpf: mascararCpf(c.cpf) })
  }

  return resposta
})

await app.listen({ port: 3000, host: "127.0.0.1" })