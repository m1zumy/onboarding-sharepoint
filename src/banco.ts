import { Pool } from "pg";
import type { Colaborador } from "./validacao.ts";

export const banco = new Pool()

export const gravar = async (cliente: string, colaboradores: Colaborador[]) => {
  const conn = await banco.connect()

  try {
    await conn.query("begin")

    const busca = await conn.query("select id from clientes where nome = $1", [cliente])
    if (busca.rows.length === 0) throw new Error(`cliente nao encontrado: ${cliente}`)
    const clienteId = busca.rows[0].id

    for (const c of colaboradores) {
      await conn.query(
        `insert into colaboradores
          (cliente_id, nome, cpf, email, cargo, admissao, departamento, telefone)
        values ($1, $2, $3, $4, $5, $6, $7, $8)
        on conflict (cliente_id, cpf) do update set
          nome = excluded.nome,
          email = excluded.email,
          cargo = excluded.cargo,
          admissao = excluded.admissao,
          departamento = excluded.departamento,
          telefone = excluded.telefone`,
        [clienteId, c.nome, c.cpf, c.email, c.cargo, c.admissao, c.departamento, c.telefone],
      )
    }

    await conn.query("commit");
  } catch (erro) {
    await conn.query("rollback")
    throw erro;
  } finally {
    conn.release()
  }
}

export const listar = async (cliente: string) => {
  const resultado = await banco.query(
    `select co.id, co.nome, co.cpf, co.email, co.cargo,
      co.admissao::text as admissao, co.departamento
    from colaboradores co
    join clientes cl on cl.id = co.cliente_id
    where cl.nome = $1
    order by co.nome`,
    [cliente],
  );

  return resultado.rows;
};