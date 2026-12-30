# onboarding-sharepoint

Migração de colaboradores para a implantação de um cliente novo em uma empresa de RH.

O cliente manda uma planilha, quase sempre com erros. O projeto lê o arquivo, corrige o que é só formatação e separa o que precisa voltar para o cliente, mostrando a linha e o motivo.

> Projeto de estudo em andamento. Todos os dados são fictícios.

## Fluxo

```
Planilha (CSV) -> limpeza -> validação -> PostgreSQL -> SharePoint
|------------- pronto -------------|     |---- próximas etapas ----|
```

## O que já funciona

**Limpeza**, para o que dá para corrigir sem perguntar ao cliente:

- nomes em maiúsculas, minúsculas ou com espaços sobrando
- CPF com ou sem pontuação, inclusive quando o Excel apaga os zeros do começo
- e-mails em maiúsculas
- datas em `DD/MM/AAAA`, convertidas para `AAAA-MM-DD`

**Validação**, para o que precisa ser rejeitado:

- nome ou cargo vazio
- CPF com dígito verificador errado
- CPF repetido na planilha
- e-mail em formato inválido
- data que não existe, como 31/02

## Como rodar

Precisa do Node.js 24 ou mais novo, que executa TypeScript sem build.

```bash
npm install
node src/migracao.ts
```

Para conferir os tipos:

```bash
npx tsc
```

## Resultado com a planilha de exemplo

A planilha `dados/empresa-a.csv` tem 40 colaboradores e uma linha vazia, com erros colocados de propósito.

```
Aprovados: 30
Rejeitados: 10
```

| Linha | Nome | Erro |
|---|---|---|
| 4 | Carla Dias | CPF inválido |
| 5 | Diego Alves | e-mail inválido |
| 15 | Natália Ribeiro | data inválida |
| 36 | Lucas Ferreira | CPF repetido |

A tabela acima mostra 4 das 10 rejeições. O número da linha é o mesmo que aparece no Excel, para o cliente achar o erro rápido.

## Estrutura

```
dados/empresa-a.csv   planilha fictícia
src/limpeza.ts        corrige a formatação
src/validacao.ts      diz o que está errado
src/migracao.ts       lê a planilha e separa aprovados e rejeitados
```

## Decisões

- **Limpeza e validação separadas:** uma só formata, a outra só decide se o dado serve.
- **CPF como texto:** se fosse número, perderia os zeros do começo.
- **Todos os erros de uma vez:** se a pessoa tiver três problemas, o cliente recebe os três e corrige em uma única volta.

## Próximas etapas

- [ ] Gravar os aprovados no PostgreSQL, separados por cliente
- [ ] API para consultar colaboradores e acompanhar a migração
- [ ] Permissões por perfil e por cliente
- [ ] Integração com o SharePoint pelo Microsoft Graph

## Limitações

- A planilha precisa ser um CSV em UTF-8 separado por `;`, com as colunas na ordem do exemplo.
- Validar o CPF confirma só a conta dos dígitos, não que ele existe na Receita Federal.
