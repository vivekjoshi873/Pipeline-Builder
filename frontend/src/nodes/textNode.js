import { useState, useEffect, useMemo } from 'react';
import { BaseNode, FormField, createInput, createOutput } from './BaseNode';
import styled from 'styled-components';
import { theme } from '../theme';

const StyledTextarea = styled.textarea`
  width: 100%;
  min-height: 60px;
  max-height: 200px;
  padding: ${theme.spacing[2]} ${theme.spacing[3]};
  border: 1px solid ${theme.colors.secondary[300]};
  border-radius: ${theme.borderRadius.md};
  font-size: ${theme.typography.fontSize.sm};
  font-family: ${theme.typography.fontFamily.sans.join(', ')};
  background: white;
  transition: all ${theme.transitions.fast};
  outline: none;
  resize: vertical;
  line-height: 1.5;

  &:focus {
    border-color: ${theme.colors.primary[500]};
    box-shadow: 0 0 0 3px ${theme.colors.primary[500]}20;
  }

  &:hover {
    border-color: ${theme.colors.secondary[400]};
  }

  &::placeholder {
    color: ${theme.colors.secondary[400]};
  }
`;

const VariableHighlight = styled.span`
  background: ${theme.colors.primary[100]};
  color: ${theme.colors.primary[700]};
  padding: 2px 4px;
  border-radius: 4px;
  font-weight: ${theme.typography.fontWeight.medium};
  border: 1px solid ${theme.colors.primary[200]};
`;

export const TextNode = ({ id, data }) => {
  const onDataChange = data?.onDataChange;
  const [text, setText] = useState(data?.text || '{{input}}');
  
  useEffect(() => {
    if (data?.text !== undefined) {
      setText(data.text);
    }
  }, [data?.text]);

  const detectedVariables = useMemo(() => {
    const variableRegex = /\{\{([^}]+)\}\}/g;
    const matches = [];
    let match;
    
    while ((match = variableRegex.exec(text)) !== null) {
      const variableName = match[1].trim();
      if (variableName && !matches.includes(variableName)) {
        matches.push(variableName);
      }
    }
    
    return matches;
  }, [text]);

  const textareaHeight = useMemo(() => {
    const lines = text.split('\n').length;
    const minHeight = 60;
    const lineHeight = 20;
    const maxHeight = 200;
    const calculatedHeight = Math.max(minHeight, lines * lineHeight);
    return Math.min(calculatedHeight, maxHeight);
  }, [text]);

  const handleTextChange = (e) => {
    const newText = e.target.value;
    setText(newText);
    onDataChange?.(id, 'text', newText);
  };

  const dynamicInputs = useMemo(() => {
    return detectedVariables.map((variableName, index) => 
      createInput(variableName, {
        title: `Variable: ${variableName}`,
        color: theme.colors.primary[500],
        top: `${(index + 1) * (100 / (detectedVariables.length + 1))}%`
      })
    );
  }, [detectedVariables]);

  const outputs = [
    createOutput('output', { 
      title: 'Text Output',
      color: '#10b981'
    })
  ];

  const renderTextWithHighlights = () => {
    if (!text) return '';
    
    const parts = text.split(/(\{\{[^}]+\}\})/g);
    return parts.map((part, index) => {
      if (part.match(/\{\{[^}]+\}\}/)) {
        return (
          <VariableHighlight key={index}>
            {part}
          </VariableHighlight>
        );
      }
      return part;
    });
  };

  return (
    <BaseNode
      id={id}
      data={data}
      nodeType="text"
      title="Text"
      inputs={dynamicInputs}
      outputs={outputs}
      defaultData={{
        text: '{{input}}'
      }}
      onDataChange={onDataChange}
    >
      <FormField label="Text Content" required>
        <StyledTextarea
          value={text}
          onChange={handleTextChange}
          placeholder="Enter text or use {{variable}} for inputs"
          style={{
            height: `${textareaHeight}px`
          }}
        />
      </FormField>
      
      {detectedVariables.length > 0 && (
        <div style={{ 
          marginTop: theme.spacing[2], 
          padding: theme.spacing[2], 
          background: theme.colors.primary[50], 
          borderRadius: theme.borderRadius.md,
          border: `1px solid ${theme.colors.primary[200]}`
        }}>
          <div style={{ 
            fontSize: theme.typography.fontSize.xs, 
            fontWeight: theme.typography.fontWeight.medium,
            color: theme.colors.primary[700],
            marginBottom: theme.spacing[1]
          }}>
            Detected Variables:
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: theme.spacing[1] }}>
            {detectedVariables.map((variable, index) => (
              <span
                key={index}
                style={{
                  background: theme.colors.primary[100],
                  color: theme.colors.primary[700],
                  padding: '2px 6px',
                  borderRadius: theme.borderRadius.sm,
                  fontSize: theme.typography.fontSize.xs,
                  fontWeight: theme.typography.fontWeight.medium,
                  border: `1px solid ${theme.colors.primary[200]}`
                }}
              >
                {variable}
              </span>
            ))}
          </div>
        </div>
      )}
      
      <div style={{ 
        marginTop: theme.spacing[2],
        fontSize: theme.typography.fontSize.xs,
        color: theme.colors.secondary[500],
        fontStyle: 'italic'
      }}>
        Preview: {renderTextWithHighlights()}
      </div>
    </BaseNode>
  );
}
