# Daymark — Personal Task Management

A responsive personal productivity workspace built with React and Redux Toolkit.

## Features
- Kanban and list views, with drag-and-drop and accessible status selection
- Today, upcoming, overdue and completed task views
- Priority, due dates, notes, search and combined filters
- Live completion and task statistics
- Local browser storage; existing tasks are migrated without changing their IDs

## Development
```sh
npm ci
npm start
npm test -- --watchAll=false
npm run build
```

Task dates use the local calendar, not UTC. This is a single-device workspace; there is no cloud sync or account system. The original storage key is retained.
