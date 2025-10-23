// toolbar.js

import { memo, useMemo } from 'react';
import { DraggableNode } from './draggableNode';
import { ToolbarContainer, ToolbarTitle, NodeGrid, NodeCategory, CategoryTitle } from './components/StyledToolbar';
import { getNodeColor, getNodeLabel } from './theme';

// Cache node configurations to prevent recreation
const CORE_NODES = ['customInput', 'llm', 'customOutput', 'text'];
const PROCESSING_NODES = ['calculator', 'database', 'api', 'filter', 'transform'];

export const PipelineToolbar = memo(() => {
    // Memoize node configurations
    const coreNodeConfigs = useMemo(() => 
        CORE_NODES.map(nodeType => ({
            key: nodeType,
            type: nodeType,
            label: getNodeLabel(nodeType),
            nodeColor: getNodeColor(nodeType)
        })), []
    );

    const processingNodeConfigs = useMemo(() => 
        PROCESSING_NODES.map(nodeType => ({
            key: nodeType,
            type: nodeType,
            label: getNodeLabel(nodeType),
            nodeColor: getNodeColor(nodeType)
        })), []
    );

    return (
        <ToolbarContainer>
            <ToolbarTitle>Pipeline Builder</ToolbarTitle>
            
            <NodeCategory>
                <CategoryTitle>Core Nodes</CategoryTitle>
                <NodeGrid>
                    {coreNodeConfigs.map(config => (
                        <DraggableNode 
                            key={config.key}
                            type={config.type} 
                            label={config.label}
                            nodeColor={config.nodeColor}
                        />
                    ))}
                </NodeGrid>
            </NodeCategory>

            <NodeCategory>
                <CategoryTitle>Processing Nodes</CategoryTitle>
                <NodeGrid>
                    {processingNodeConfigs.map(config => (
                        <DraggableNode 
                            key={config.key}
                            type={config.type} 
                            label={config.label}
                            nodeColor={config.nodeColor}
                        />
                    ))}
                </NodeGrid>
            </NodeCategory>
        </ToolbarContainer>
    );
});
