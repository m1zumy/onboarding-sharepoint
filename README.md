# onboarding-sharepoint

Leva os colaboradores de um cliente novo da planilha até o SharePoint, com os dados conferidos e cada empresa vendo só o que é dela.

> Projeto de estudo. As empresas e as pessoas são fictícias.

## Objetivo

Quando uma empresa de RH começa a atender um cliente, ela recebe os dados dos colaboradores em planilhas. É comum virem com CPF sem os zeros do começo, data que não existe, e-mail errado e gente repetida. Corrigir isso na mão demora, e um erro que passa pode chegar até a folha de pagamento.

Além disso, são dados pessoais de várias empresas no mesmo lugar. Um cliente não pode ver os dados do outro.

Este projeto resolve as duas partes: **organiza a entrada dos dados** e **controla quem pode ver o quê**.

## O que ele faz no final

1. Recebe a planilha do cliente.
2. Corrige o que é só formatação.
3. Separa o que está errado e mostra a linha e o motivo, para o cliente arrumar.
4. Guarda os dados aprovados no PostgreSQL, separados por cliente.
5. Disponibiliza a consulta por uma API, respeitando as permissões de cada pessoa.
6. Publica os dados no site do cliente no SharePoint, com grupos e permissões próprios.

Os itens 1 a 5 já funcionam. A integração com o SharePoint está em desenvolvimento.

## Tecnologias

TypeScript, Node.js, Fastify e PostgreSQL. A integração com o SharePoint será feita pelo Microsoft Graph.

## Como rodar

Você precisa do [Node.js](https://nodejs.org) 24 ou mais novo e do [PostgreSQL](https://www.postgresql.org/download/).

**1. Baixe o projeto e instale as dependências**

```bash
git clone https://github.com/m1zumy/onboarding-sharepoint.git
cd onboarding-sharepoint
npm install
```

**2. Crie o banco e as tabelas**

```bash
psql -U postgres -c "create database onboarding"
psql -U postgres -d onboarding -f sql/schema.sql
```

**3. Crie um arquivo `.env` na raiz**

```
PGHOST=localhost
PGUSER=postgres
PGPASSWORD=sua_senha
PGDATABASE=onboarding
```

**4. Importe as planilhas**

```bash
node --env-file=.env src/migracao.ts empresa-a
node --env-file=.env src/migracao.ts empresa-b
```

O terminal mostra quantos foram aprovados e o motivo de cada rejeição:

```
Aprovados: 16
Rejeitados: 5
```

| Linha | Nome | Erros |
|---|---|---|
| 5 | Tiago Melo | data inválida |
| 8 | Camila Brito | e-mail inválido |
| 15 | Wagner Tavares | CPF inválido, cargo vazio |
| 19 | Hugo Bittencourt | data inválida |
| 22 | Bianca Fonseca | cpf repetido |

Pode rodar de novo sem medo: quem já existe é atualizado, não duplicado.

**5. Ligue a API**

```bash
node --env-file=.env src/api.ts
```

## Como usar a API

```
GET /clientes/:cliente/colaboradores
```

O header `x-usuario` diz quem está pedindo. No Windows, use `curl.exe` no lugar de `curl`.

```bash
curl -H "x-usuario: rh.b" http://localhost:3000/clientes/empresa-b/colaboradores
```

| Usuário | empresa-a | empresa-b | CPF |
|---|---|---|---|
| `rh.a` | vê | bloqueado | completo |
| `rh.b` | bloqueado | vê | completo |
| `gestor.a` | vê | bloqueado | mascarado |
| `analista` | vê | vê | completo |

Sem permissão, a resposta é `403`. Sem usuário, ou com um que não existe, é `401`.

> O header `x-usuario` é um login simulado, só para testar no próprio computador. Em um ambiente real, a identidade viria do Microsoft Entra ID.

## Estrutura

```
dados/               planilhas fictícias
sql/schema.sql       tabelas do banco
src/migracao.ts      lê a planilha e separa aprovados e rejeitados
src/limpeza.ts       corrige a formatação
src/validacao.ts     diz o que está errado
src/banco.ts         grava e consulta no PostgreSQL
src/permissoes.ts    define quem pode ver o quê
src/api.ts           API de consulta
```

## Decisões

- **Limpeza e validação separadas:** uma só formata, a outra só decide se o dado serve.
- **CPF como texto:** se fosse número, perderia os zeros do começo.
- **Tudo ou nada:** se a gravação falhar no meio, nada fica salvo pela metade.
- **Repetição por cliente:** a mesma pessoa pode estar em duas empresas, mas não duas vezes na mesma.
- **Acesso mínimo:** cada perfil vê só o que precisa. O gestor consulta a equipe, mas não o CPF completo.
