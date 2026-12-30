import Fastify from "fastify"
import { listar } from "./banco.ts"
import { buscarUsuario, pode } from "./permissoes.ts"

const app = Fastify({ logger: true })

const mascararCpf = (cpf: string) => {
  return `***-***-${cpf.slice(6, 9)}-**`
}

app.get<{ Params: { cliente: string } }>("/clientes/:cliente/colaboradores", async (req, reply) => {
  const { cliente } = req.params
  const usuario = buscarUsuario(String(req.headers["x-usuario"]))

  if (!usuario) return reply.code(401).send({ erro: "usuário não identificado" })
  if (!pode(usuario, "ler", cliente)) return reply.code(403).send({ erro: "sem permissão" })

  const colaboradores = await listar(cliente)
  if (pode(usuario, "ver-cpf", cliente)) return colaboradores

  const resposta = []
  for (const c of colaboradores) {
    resposta.push({ ...c, cpf: mascararCpf(c.cpf) })
  }

  return resposta
})

await app.listen({ port: 3000, host: "127.0.0.1" })