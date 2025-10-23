import { memo, useCallback } from 'react';
import { StyledDraggableNode, NodeIcon, NodeLabel } from './components/StyledToolbar';
import { getNodeColor } from './theme';


const NODE_ICONS = {
  'customInput': '📥',
  'customOutput': '📤',
  'llm': '🤖',
  'text': '📝',
  'calculator': '🧮',
  'database': '🗄️',
  'api': '🌐',
  'filter': '🔍',
  'transform': '🔄',
};

export const DraggableNode = memo(({ type, label, nodeColor }) => {
    const onDragStart = useCallback((event, nodeType) => {
      const appData = { nodeType }
      event.target.style.cursor = 'grabbing';
      event.dataTransfer.setData('application/reactflow', JSON.stringify(appData));
      event.dataTransfer.effectAllowed = 'move';
    }, []);

    const onDragEnd = useCallback((event) => {
      event.target.style.cursor = 'grab';
    }, []);

    const getNodeIcon = useCallback((nodeType) => {
      return NODE_ICONS[nodeType] || '⚙️';
    }, []);
  
    return (
      <StyledDraggableNode
        className={type}
        onDragStart={(event) => onDragStart(event, type)}
        onDragEnd={onDragEnd}
        nodeColor={nodeColor || getNodeColor(type)}
        draggable
      >
        <NodeIcon>{getNodeIcon(type)}</NodeIcon>
        <NodeLabel>{label}</NodeLabel>
      </StyledDraggableNode>
    );
  });
  