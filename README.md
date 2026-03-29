# Product Excel Service (TypeScript)

This small project demonstrates reading and writing Excel files to store product data, using TypeScript, `http`, and `fs.promises`.

Quick start:

```bash
npm install
npm run build
npm start
```

Or for development with ts-node:

```bash
npm install
npm run dev
```

## Endpoints

Os endpoints disponíveis nesta API (assumindo `baseUrl = http://localhost:3000`):

Products
- GET /products — lista todos os produtos
- GET /products/:id — obtém produto por `id`
- POST /products — cria produto (body JSON: `{ "name": string, "price": number }`)
- PUT /products/:id — atualiza produto (body JSON com campos a atualizar)
- DELETE /products/:id — remove produto

Orders
- GET /orders — lista pedidos
- GET /orders/:id — obtém pedido por `id`
- POST /orders — cria pedido (ex.: `{ "customer": string, "items": [{ "productId": string, "quantity": number }] }`)
- PUT /orders/:id — atualiza pedido
- DELETE /orders/:id — remove pedido

Sales
- GET /sales — lista vendas
- GET /sales/:id — obtém venda por `id`
- POST /sales — cria venda (ex.: `{ "productId": string, "quantity": number, "total": number }`)
- PUT /sales/:id — atualiza venda
- DELETE /sales/:id — remove venda

### Observações
- Envie `Content-Type: application/json` nos requests com body.
- O campo `id` retornado nas respostas deve ser usado para chamadas que exigem `:id`.
- Se quiser, posso gerar uma Postman Collection com estes endpoints.
