# API Sentinel

API reliability and QA platform. Current state: Phase 1 (project setup).

## Run

    npm install
    cp server/.env.example server/.env
    npm run dev:server    # terminal 1, port 5050
    npm run dev:client    # terminal 2, http://localhost:5173

## Check

    npm test
    npm run lint
    npm run build
