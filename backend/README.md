# Instagram backend

Express + MongoDB API for the Instagram frontend.

## Run

```bash
npm install
npm run dev
```

The API runs on `http://localhost:3030`. Development uses MongoDB at
`mongodb://127.0.0.1:27017` and database `instagram_db`. Set `MONGO_URL`,
`DB_NAME`, `SECRET`, or `PORT` to override the defaults.

## API

- `/api/auth/login`
- `/api/auth/signup`
- `/api/auth/logout`
- `/api/user`
- `/api/story`
