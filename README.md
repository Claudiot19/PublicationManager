# Publication Manager

Aplicación web para administrar publicaciones. Permite crear, listar, ver el detalle, editar y eliminar publicaciones mediante eliminación lógica.

## Tecnologías

- **Frontend:** React 18, TypeScript, Vite, Axios
- **Backend:** NestJS 10, Mongoose, class-validator, class-transformer
- **Base de datos:** MongoDB (también soporta `mongodb-memory-server` para desarrollo local)
- **Control de versiones:** Git

## Requisitos previos

- Node.js 18 o superior
- npm 9 o superior
- MongoDB 6 o superior corriendo localmente, **o** usar el modo embebido (`MONGODB_URI=memory://`)

## Estructura del proyecto

```
publication-manager/
├── backend/
│   ├── src/
│   │   ├── main.ts
│   │   ├── app.module.ts
│   │   ├── common/
│   │   │   ├── filters/
│   │   │   └── pipes/
│   │   ├── config/
│   │   └── publications/
│   │       ├── dto/
│   │       │   ├── create-publication.dto.ts
│   │       │   └── update-publication.dto.ts
│   │       ├── schemas/
│   │       │   └── publication.schema.ts
│   │       ├── publications.controller.ts
│   │       ├── publications.service.ts
│   │       └── publications.module.ts
│   ├── .env.example
│   ├── package.json
│   ├── tsconfig.json
│   └── nest-cli.json
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   │   ├── httpClient.ts
│   │   │   └── publicationsApi.ts
│   │   ├── components/
│   │   │   ├── AppHeader.tsx
│   │   │   ├── ConfirmDialog.tsx
│   │   │   ├── EmptyState.tsx
│   │   │   └── StatusBadge.tsx
│   │   ├── features/
│   │   │   └── publications/
│   │   │       ├── PublicationDetail.tsx
│   │   │       ├── PublicationForm.tsx
│   │   │       ├── PublicationsPage.tsx
│   │   │       └── PublicationsTable.tsx
│   │   ├── types/publication.ts
│   │   ├── utils/formatDate.ts
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   └── styles.css
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   ├── tsconfig.json
│   └── vite.config.ts
├── README.md
└── .gitignore
```

## Variables de entorno

### Backend (`backend/.env`)

| Variable      | Valor por defecto                                  |
| ------------- | -------------------------------------------------- |
| MONGODB_URI   | `mongodb://localhost:27017/publication_manager`    |
| PORT          | `3000`                                             |
| FRONTEND_URL  | `http://localhost:5173`                            |

Para correr sin instalar MongoDB localmente:

```
MONGODB_URI=memory://
```

### Frontend (`frontend/.env`)

| Variable      | Valor por defecto       |
| ------------- | ----------------------- |
| VITE_API_URL  | `http://localhost:3000` |

Copia los archivos `.env.example` a `.env` en cada carpeta antes de iniciar:

```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

## Instalación

### Backend

```bash
cd backend
npm install
```

### Frontend

```bash
cd frontend
npm install
```

## Ejecución local

### Backend

```bash
cd backend
npm run start:dev
```

El servidor queda disponible en `http://localhost:3000`.

### Frontend

```bash
cd frontend
npm run dev
```

La aplicación queda disponible en `http://localhost:5173`.

## Scripts disponibles

### Backend

| Comando             | Descripción                              |
| ------------------- | ---------------------------------------- |
| `npm run start:dev` | Inicia el servidor en modo desarrollo    |
| `npm run build`     | Compila TypeScript a JavaScript          |
| `npm run start`     | Inicia el servidor compilado             |

### Frontend

| Comando             | Descripción                              |
| ------------------- | ---------------------------------------- |
| `npm run dev`       | Inicia Vite en modo desarrollo           |
| `npm run build`     | Compila la aplicación para producción    |
| `npm run preview`   | Sirve el build de producción localmente  |

## Endpoints disponibles

Base URL: `http://localhost:3000`

| Método | Ruta                | Descripción                                         |
| ------ | ------------------- | --------------------------------------------------- |
| GET    | `/publications`     | Lista las publicaciones no eliminadas               |
| GET    | `/publications/:id` | Obtiene el detalle de una publicación vigente       |
| POST   | `/publications`     | Crea una publicación                                |
| PATCH  | `/publications/:id` | Actualización parcial                               |
| DELETE | `/publications/:id` | Eliminación lógica (asigna `deletedAt`)             |

### Ejemplo de payload (POST / PATCH)

```json
{
  "title": "Convocatoria oficial",
  "description": "Descripción detallada de la convocatoria.",
  "author": "Dirección General",
  "status": "activo"
}
```

## Nota sobre eliminación lógica

- El endpoint `DELETE /publications/:id` **no** borra el documento. Asigna el campo `deletedAt` con la fecha actual.
- Los endpoints `GET /publications` y `GET /publications/:id` filtran por `deletedAt: null`, por lo que las publicaciones eliminadas dejan de aparecer en el listado y en el detalle.
- Esta estrategia permite auditoría posterior y, si fuera necesario, restauración manual del registro.

## Nota sobre `mongodb-memory-server`

Para facilitar la evaluación local sin instalar MongoDB, el backend soporta una instancia embebida en memoria. Si `MONGODB_URI` comienza con `memory://`, se inicia `mongodb-memory-server` al arrancar la aplicación y se utiliza esa URI durante la sesión. La primera ejecución descarga el binario de MongoDB (~80 MB) y queda cacheado para próximos arranques.

Para entornos reales (staging o producción) basta con apuntar `MONGODB_URI` a la cadena de conexión del servidor MongoDB correspondiente.
