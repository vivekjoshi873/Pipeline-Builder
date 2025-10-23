# Backend Server

This is the FastAPI backend server for the Pipeline Builder application.

## Setup

1. Install Python dependencies:
```bash
pip install -r requirements.txt
```

2. Start the server:
```bash
python start_server.py
```

Or alternatively:
```bash
uvicorn main:app --host 0.0.0.0 --port 8000 --reload
```

The server will start on `http://localhost:8000`

## API Endpoints

### POST /pipelines/parse

Validates a pipeline and checks if it forms a valid DAG (Directed Acyclic Graph).

**Request Body:**
```json
{
  "nodes": [
    {
      "id": "node-1",
      "type": "customInput",
      "position": {"x": 100, "y": 100},
      "data": {}
    }
  ],
  "edges": [
    {
      "id": "edge-1",
      "source": "node-1",
      "target": "node-2",
      "sourceHandle": "output",
      "targetHandle": "input"
    }
  ]
}
```

**Response:**
```json
{
  "num_nodes": 2,
  "num_edges": 1,
  "is_dag": true,
  "message": "Pipeline is valid! 2 nodes and 1 connections form a valid DAG."
}
```

## DAG Validation

The server uses a Depth-First Search (DFS) algorithm to detect cycles in the graph:

- **Valid DAG**: No cycles detected, pipeline can be executed
- **Invalid DAG**: Cycles detected, pipeline has circular dependencies

## CORS

The server is configured with CORS middleware to allow requests from the React frontend running on `localhost:3000` and `localhost:3001`.
