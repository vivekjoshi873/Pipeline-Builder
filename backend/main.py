from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Dict, Any
import json

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:3001"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class Node(BaseModel):
    id: str
    type: str
    position: Dict[str, float]
    data: Dict[str, Any]

class Edge(BaseModel):
    id: str
    source: str
    target: str
    sourceHandle: str = None
    targetHandle: str = None

class PipelineRequest(BaseModel):
    nodes: List[Node]
    edges: List[Edge]

class PipelineResponse(BaseModel):
    num_nodes: int
    num_edges: int
    is_dag: bool
    message: str = ""

def is_dag(nodes: List[Node], edges: List[Edge]) -> bool:
    """
    Check if the graph is a Directed Acyclic Graph (DAG) using DFS.
    Returns True if the graph is a DAG (no cycles), False otherwise.
    """
    if not nodes:
        return True
    
    graph = {node.id: [] for node in nodes}
    for edge in edges:
        if edge.source in graph and edge.target in graph:
            graph[edge.source].append(edge.target)
    
    state = {node.id: 0 for node in nodes}
    
    def has_cycle(node_id: str) -> bool:
        if state[node_id] == 1:
            return True
        if state[node_id] == 2:
            return False
        
        state[node_id] = 1
        
        for neighbor in graph[node_id]:
            if has_cycle(neighbor):
                return True
        
        state[node_id] = 2
        return False
    
    for node in nodes:
        if state[node.id] == 0:
            if has_cycle(node.id):
                return False
    
    return True

@app.get('/')
def read_root():
    return {'Ping': 'Pong'}

@app.post('/pipelines/parse')
def parse_pipeline(pipeline: PipelineRequest):
    try:
        num_nodes = len(pipeline.nodes)
        num_edges = len(pipeline.edges)
        
        is_dag_result = is_dag(pipeline.nodes, pipeline.edges)
        
        if is_dag_result:
            message = f"Pipeline is valid! {num_nodes} nodes and {num_edges} connections form a valid DAG."
        else:
            message = f"Pipeline has cycles! {num_nodes} nodes and {num_edges} connections contain circular dependencies."
        
        return {
            'num_nodes': num_nodes,
            'num_edges': num_edges,
            'is_dag': is_dag_result,
            'message': message
        }
        
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Error processing pipeline: {str(e)}")
