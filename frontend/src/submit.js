import { useState } from 'react';
import { useStore } from './store';
import { SubmitContainer, StyledSubmitButton, StatusMessage } from './components/StyledUI';

export const SubmitButton = () => {
    const [loading, setLoading] = useState(false);
    const [alert, setAlert] = useState(null);
    const { nodes, edges } = useStore();

    const handleSubmit = async () => {
        if (nodes.length === 0) {
            setAlert({
                type: 'warning',
                message: 'Please add at least one node to the pipeline before submitting.'
            });
            setTimeout(() => setAlert(null), 5000);
            return;
        }

        setLoading(true);
        setAlert(null);

        try {
            const pipelineData = {
                nodes: nodes.map(node => ({
                    id: node.id,
                    type: node.type,
                    position: node.position,
                    data: node.data
                })),
                edges: edges.map(edge => ({
                    id: edge.id,
                    source: edge.source,
                    target: edge.target,
                    sourceHandle: edge.sourceHandle,
                    targetHandle: edge.targetHandle
                }))
            };

            const response = await fetch('http://localhost:8000/pipelines/parse', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(pipelineData)
            });

            if (!response.ok) {
                const errorText = await response.text();
                throw new Error(`HTTP error! status: ${response.status}, message: ${errorText}`);
            }

            const result = await response.json();
            
            setAlert({
                type: result.is_dag ? 'success' : 'error',
                message: result.message,
                details: {
                    nodes: result.num_nodes,
                    edges: result.num_edges,
                    isDag: result.is_dag
                }
            });

        } catch (error) {
            console.error('Error submitting pipeline:', error);
            setAlert({
                type: 'error',
                message: `Failed to submit pipeline: ${error.message}. Make sure the backend is running on port 8000.`
            });
        } finally {
            setLoading(false);
            setTimeout(() => setAlert(null), 8000);
        }
    };

    return (
        <>
            <SubmitContainer>
                <StyledSubmitButton 
                    type="submit" 
                    onClick={handleSubmit}
                    disabled={loading}
                >
                    {loading ? (
                        <>
                            <span>Processing...</span>
                        </>
                    ) : (
                        'Submit Pipeline'
                    )}
                </StyledSubmitButton>
            </SubmitContainer>
            
            {alert && (
                <StatusMessage type={alert.type}>
                    <div style={{ marginBottom: '8px', fontWeight: '600' }}>
                        {alert.message}
                    </div>
                    {alert.details && (
                        <div style={{ fontSize: '12px', opacity: 0.9 }}>
                            Nodes: {alert.details.nodes} | Edges: {alert.details.edges} | 
                            DAG: {alert.details.isDag ? '✅ Valid' : '❌ Invalid'}
                        </div>
                    )}
                </StatusMessage>
            )}
        </>
    );
}
    