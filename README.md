# TaskBoard — starter scaffold

The skeleton for the [TaskBoard tutorial](../taskboard/README.md). Every file here
either works already or contains a `TODO` naming the exercise that fills it in.

**Copy it, don't clone it** — this becomes your project:

```bash
cp -r taskboard-starter ~/taskboard
cd ~/taskboard
git init && git add . && git commit -m "Initial commit: scaffold"
```

## What's already done for you

Boilerplate that teaches nothing: Vite config, `package.json`, `index.html`,
design tokens and base CSS, the app factory's imports, `requirements.txt`,
sample seed data, and a zero-dependency checker for the STEP 2 kata.

## What you write

Everything marked `TODO`. Run the app at any point — unimplemented pieces render
a placeholder telling you which exercise they belong to, so it always boots.

```bash
cd frontend && npm install && npm run dev      # http://localhost:5173
```

## Map of the TODOs

| File | Exercise |
| :-- | :-- |
| `frontend/src/lib/moveCard.js` | 2.1 |
| `frontend/src/types/task.ts` | 3.1 |
| `frontend/src/index.css` | 4.1, 4.2 |
| `frontend/src/components/Column.jsx`, `TaskCard.jsx` | 5a.1, 5a.2, 5b.1 |
| `frontend/src/components/TaskModal.jsx` | 5c.1, 5f.1 |
| `frontend/src/boardReducer/index.js` | 5d.1 |
| `frontend/src/api/mockApi.js` | 5e.1 |
| `frontend/src/hooks/useTasks.js` | 5e.2, 5e.3 |
| `frontend/src/components/Board.jsx` | 5g.1, 5g.2 |
| `frontend/src/App.jsx` | 5h.1 |
| `frontend/src/api/client.js` | 10.3 |
| `frontend/src/context/AuthContext.jsx` | 11.3 |
| `frontend/src/hooks/useDebounced.js` | 15.2 |
| `backend/app/__init__.py` | 7.1 |
| `backend/app/schemas.py`, `validation.py` | 8.1, 8.2 |
| `backend/app/models.py` | 9.1, 9.2 |
| `backend/app/routes/tasks.py` | 8.3, 10.1, 10.2, 13.1, 15.1 |
| `backend/app/auth.py`, `routes/auth.py` | 11.1, 11.2 |
| `backend/app/routes/tags.py` | 14.1, 14.2 |
