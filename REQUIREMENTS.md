## Database Schema

- **users**(id PK, first_name, last_name, email UNIQUE, password_digest, created_at)
- **products**(id PK, name, price, category, created_at)
- **orders**(id PK, user_id FK->users.id, status ENUM('active','complete'), created_at)
- **order_products**(id PK, order_id FK->orders.id, product_id FK->products.id, quantity)

## Endpoints (RESTful)

- **Users**
  - `POST /api/users` — register (returns JWT)
  - `POST /api/users/auth` — login (returns JWT)
  - `GET /api/users` — list (**protected**)
  - `GET /api/users/:id` — show (**protected**)
  - `DELETE /api/users/:id` — delete (**protected**)

- **Products**
  - `GET /api/products` — list
  - `GET /api/products/:id` — show
  - `POST /api/products` — create (**protected**)
  - `PUT /api/products/:id` — update (**protected**)
  - `DELETE /api/products/:id` — delete (**protected**)

- **Orders**
  - `POST /api/orders` — create (**protected**)
  - `POST /api/orders/:id/products` — add product (**protected**)
  - `GET /api/orders/:userId/current` — current order (**protected**)