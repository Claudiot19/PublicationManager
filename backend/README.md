# Backend - Publication Manager

API REST construida con NestJS y MongoDB para administrar publicaciones

## Requisitos para correr

- Node.js 18 o superior
- MongoDB en ejecucion local o remoto

## Instalacion

```bash
npm install
```

## Variables de entorno

Copia el archivo `.env.example` a `.env` y ajusta los valores:

```bash
cp .env.example .env
```

| Variable      | Descripcion                              |
| ------------- | ---------------------------------------- |
| MONGODB_URI   | Cadena de conexion a MongoDB             |
| PORT          | Puerto del servidor HTTP                 |
| FRONTEND_URL  | Origen permitido para CORS               |

## Ejecucion

```bash
npm run start:dev
```

## Endpoints

| Metodo | Ruta                | Descripcion                                  |
| ------ | ------------------- | -------------------------------------------- |
| GET    | /publications       | Lista las publicaciones activas              |
| GET    | /publications/:id   | Obtiene el detalle de una publicacion        |
| POST   | /publications       | Crea una nueva publicacion                   |
| PATCH  | /publications/:id   | Actualiza parcialmente una publicacion       |
| DELETE | /publications/:id   | Elimina logicamente una publicacion          |
