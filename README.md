# Architecture

```text
UI (React - App.tsx)
        ↓
API Layer
  ├── register (POST /register)
  ├── auth (POST /auth)
  └── logs (POST /logs)
        ↓
Auth Module (auth.ts)
  ├── sends credentials
  └── stores access_token in localStorage
        ↓
Logging Module (log.ts)
  ├── reusable Log()
  └── attaches Bearer token
        ↓
Storage (localStorage)
  ├── clientID
  ├── clientSecret
  └── token
```
