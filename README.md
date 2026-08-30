# Product Sales API (TypeScript & Express)

API em Node.js para gerenciamento de Produtos, Pedidos e Vendas. O projeto adota princípios **SOLID**, **Injeção de Dependências** e uma arquitetura em camadas (`Model -> DAO -> UseCase -> Controller`).

## Tecnologias Utilizadas
- **Node.js** & **TypeScript**
- **Express.js** (Roteamento e Middlewares)
- **better-sqlite3** (Banco de dados relacional de alta performance)
- **Zod** (Validação estrita de esquemas e payloads)

## Estrutura e Arquitetura

- **Models** (`src/models/`): Interfaces do domínio e as **regras de negócio** intrínsecas a cada entidade — `calculateTotal`, `canBePaid`, e os mappers de linha crua para model (`mapRowToProduct`, `mapRowsToOrders`). São funções puras, sem conhecimento de banco ou HTTP.
- **Schemas** (`src/schemas/`): Um arquivo Zod por domínio, definindo o contrato de entrada da API. Os tipos do domínio derivam daqui via `z.infer`.
- **DAOs** (`src/dao/`): Acesso ao SQLite via `prepared statements`. Não decidem regra de negócio.
- **UseCases** (`src/usecases/`): Lógica de aplicação — orquestram DAOs, delegam decisões de domínio aos models e coordenam transações.
- **Controllers** (`src/controllers/`): Lidam exclusivamente com HTTP.
- **Composition Root**: `createRoutes(db)` em `src/routes.ts` recebe a conexão e monta toda a cadeia de injeção; `src/server.ts` cria a conexão.
- **Migrations** (`migrations/`): Arquivos `.sql` versionados na raiz do projeto, aplicados por `src/db/migrator.ts`.

### Sobre as migrations

O runner mantém uma tabela `schema_migrations` com nome, checksum SHA-256 e data de cada arquivo aplicado. Isso garante:

- Cada migration roda **uma única vez**, dentro da sua própria transação.
- Editar um `.sql` **já aplicado** faz o runner falhar com `Migration X changed after being applied`, em vez de deixar os ambientes divergirem em silêncio.

Para alterar o schema, sempre crie um arquivo novo (`006-...sql`); nunca edite um já aplicado.

## Scripts Disponíveis

```bash
npm install

npm run dev            # desenvolvimento (ts-node)

npm run migrate        # aplica as migrations (desenvolvimento)

npm run build          # compila para dist/
npm run migrate:prod   # aplica as migrations em produção (sem ts-node)
npm start              # roda o build
```

## Variáveis de Ambiente
- `PORT`: Porta do servidor (Padrão: 3000)
- `SQLITE_IN_MEMORY`: Defina como `1` para rodar o SQLite em RAM em vez de disco.
- `SQLITE_FILENAME`: Nome do arquivo do banco (Padrão: `data.db`).
- `MIGRATE_ON_START`: Defina como `1` para que o servidor rode as migrations ao iniciar.

## Endpoints

A API roda por padrão em `http://localhost:3000`.
Envie `Content-Type: application/json` nos requests com body. O `Zod` rejeita payloads malformados com `400 Bad Request`.

### Paginação

Os três endpoints de listagem aceitam `?limit=` (padrão `20`, máximo `100`) e `?offset=` (padrão `0`), e respondem com envelope:

```json
{ "data": [], "limit": 20, "offset": 0, "total": 137 }
```

Os endpoints de item único (`GET /:id`) devolvem o objeto direto.

### Products
- `GET /products` — lista produtos (paginado)
- `GET /products/:id` — obtém produto por `id`
- `POST /products` — cria produto (`{ "name": string, "price": number, "description"?: string, "sku"?: string }`)
- `PUT /products/:id` — atualiza produto (payload parcial)
- `DELETE /products/:id` — remove produto

> Produtos referenciados por pedidos ou vendas não podem ser removidos (`ON DELETE RESTRICT`) e retornam `400`.

### Orders

**O servidor calcula o dinheiro.** O `unitPrice` é lido da tabela `products` no momento da criação (snapshot do preço praticado) e o `total` é a soma de `quantidade × preço unitário`. `total` e `unitPrice` **não são aceitos no corpo do request** — se enviados, são ignorados.

- `GET /orders` — lista pedidos com os itens populados (paginado)
- `GET /orders/:id` — obtém pedido por `id`
- `POST /orders` — cria pedido:
  ```json
  { "items": [ { "productId": 1, "quantity": 2 } ] }
  ```
  Retorna `400` se algum `productId` não existir.
- `PUT /orders/:id` — atualiza itens e/ou status (`{ "items": [...], "status": "shipped" }`)
- `POST /orders/:id/pay` — **paga o pedido**: gera uma venda por item e muda o status para `paid`, tudo em uma transação. Retorna `409` se o pedido não estiver `pending`, e `404` se não existir.
- `DELETE /orders/:id` — remove pedido (os itens caem em cascata)

### Sales

Vendas são geradas automaticamente por `POST /orders/:id/pay`. O endpoint de criação direta existe para vendas avulsas, e o `total` também é calculado pelo servidor a partir do preço do produto.

- `GET /sales` — lista vendas (paginado)
- `GET /sales/:id` — obtém venda por `id`
- `POST /sales` — cria venda avulsa (`{ "productId": 1, "quantity": 2, "orderId"?: number }`)
- `PUT /sales/:id` — atualiza venda (o `total` é recalculado)
- `DELETE /sales/:id` — remove venda

## Fluxo completo

```bash
curl -XPOST localhost:3000/products -H 'Content-Type: application/json' \
     -d '{"name":"Teclado","price":100,"sku":"KB-1"}'

curl -XPOST localhost:3000/orders -H 'Content-Type: application/json' \
     -d '{"items":[{"productId":1,"quantity":2}]}'

curl -XPOST localhost:3000/orders/1/pay

curl localhost:3000/sales
```
