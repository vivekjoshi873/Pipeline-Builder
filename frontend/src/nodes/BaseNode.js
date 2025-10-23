import { useState, useEffect, memo } from 'react';
import { Handle, Position } from 'reactflow';
import styled from 'styled-components';
import { theme, getNodeColor } from '../theme';
const StyledNode = styled.div`
  width: 220px;
  min-height: 100px;
  background: ${theme.colors.neutral[50]};
  border: 2px solid ${props => props.nodeColor || theme.colors.primary[500]};
  border-radius: ${theme.borderRadius.xl};
  box-shadow: ${theme.shadows.lg};
  font-family: ${theme.typography.fontFamily.sans.join(', ')};
  transition: all ${theme.transitions.normal};
  position: relative;
  overflow: hidden;

  &:hover {
    transform: translateY(-2px);
    box-shadow: ${theme.shadows.xl};
    border-color: ${props => props.nodeColor ? `${props.nodeColor}dd` : `${theme.colors.primary[500]}dd`};
  }

  &:focus-within {
    border-color: ${props => props.nodeColor || theme.colors.primary[500]};
    box-shadow: 0 0 0 3px ${props => props.nodeColor ? `${props.nodeColor}20` : `${theme.colors.primary[500]}20`};
  }
`;

const NodeHeader = styled.div`
  background: linear-gradient(135deg, ${props => props.nodeColor || theme.colors.primary[500]} 0%, ${props => props.nodeColor ? `${props.nodeColor}dd` : `${theme.colors.primary[500]}dd`} 100%);
  color: white;
  padding: ${theme.spacing[3]} ${theme.spacing[4]};
  border-radius: ${theme.borderRadius.xl} ${theme.borderRadius.xl} 0 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(45deg, transparent 30%, rgba(255, 255, 255, 0.1) 50%, transparent 70%);
    transform: translateX(-100%);
    transition: transform ${theme.transitions.slow};
  }

  &:hover::before {
    transform: translateX(100%);
  }
`;

const NodeTitle = styled.span`
  font-weight: ${theme.typography.fontWeight.semibold};
  font-size: ${theme.typography.fontSize.sm};
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
`;

const NodeStatus = styled.span`
  font-size: ${theme.typography.fontSize.xs};
  padding: ${theme.spacing[1]} ${theme.spacing[2]};
  border-radius: ${theme.borderRadius.md};
  background: ${props => {
    switch(props.status) {
      case 'active': return theme.colors.success[500];
      case 'error': return theme.colors.error[500];
      case 'warning': return theme.colors.warning[500];
      default: return theme.colors.neutral[500];
    }
  }};
  color: white;
  font-weight: ${theme.typography.fontWeight.medium};
  text-transform: uppercase;
  letter-spacing: 0.05em;
`;

const NodeContent = styled.div`
  padding: ${theme.spacing[4]};
  background: white;
  min-height: 60px;
`;

export const BaseNode = memo(({ 
  id, 
  data, 
  nodeType, 
  title, 
  inputs = [], 
  outputs = [], 
  children,
  defaultData = {},
  onDataChange
}) => {
  const [nodeData, setNodeData] = useState({ ...defaultData, ...data });
  useEffect(() => {
    if (data) {
      setNodeData(prev => ({ ...prev, ...data }));
    }
  }, [data]);

  const handleDataChange = (field, value) => {
    const newData = { ...nodeData, [field]: value };
    setNodeData(newData);
    if (onDataChange) {
      onDataChange(id, field, value);
    }
  };

  const nodeColor = getNodeColor(nodeType);

  return (
    <StyledNode nodeColor={nodeColor}>
      {inputs.map((input, index) => (
        <Handle
          key={`input-${input.id || index}`}
          type="target"
          position={Position.Left}
          id={input.id || `${id}-${input.name || `input-${index}`}`}
          style={{
            top: input.top || `${(index + 1) * (100 / (inputs.length + 1))}%`,
            background: input.color || theme.colors.primary[500],
            width: '12px',
            height: '12px',
            border: '2px solid white',
            borderRadius: '50%',
            boxShadow: theme.shadows.md,
            ...input.style
          }}
          title={input.title || input.name}
        />
      ))}

      <NodeHeader nodeColor={nodeColor}>
        <NodeTitle>{title || nodeType}</NodeTitle>
        {data?.status && (
          <NodeStatus status={data.status}>
            {data.status}
          </NodeStatus>
        )}
      </NodeHeader>

      <NodeContent>
        {children}
      </NodeContent>

      {outputs.map((output, index) => (
        <Handle
          key={`output-${output.id || index}`}
          type="source"
          position={Position.Right}
          id={output.id || `${id}-${output.name || `output-${index}`}`}
          style={{
            top: output.top || `${(index + 1) * (100 / (outputs.length + 1))}%`,
            background: output.color || theme.colors.success[500],
            width: '12px',
            height: '12px',
            border: '2px solid white',
            borderRadius: '50%',
            boxShadow: theme.shadows.md,
            ...output.style
          }}
          title={output.title || output.name}
        />
      ))}
    </StyledNode>
  );
});

export const createInput = (name, options = {}) => ({
  name,
  id: options.id,
  title: options.title,
  color: options.color || '#3b82f6',
  top: options.top,
  style: options.style
});

export const createOutput = (name, options = {}) => ({
  name,
  id: options.id,
  title: options.title,
  color: options.color || '#10b981',
  top: options.top,
  style: options.style
});

const StyledFormField = styled.div`
  margin-bottom: ${theme.spacing[3]};
  
  &:last-child {
    margin-bottom: 0;
  }
`;

const StyledFormLabel = styled.label`
  display: block;
  font-size: ${theme.typography.fontSize.xs};
  font-weight: ${theme.typography.fontWeight.medium};
  color: ${theme.colors.secondary[700]};
  margin-bottom: ${theme.spacing[1]};
  text-transform: uppercase;
  letter-spacing: 0.05em;
`;

const StyledFormInput = styled.input`
  width: 100%;
  padding: ${theme.spacing[2]} ${theme.spacing[3]};
  border: 1px solid ${theme.colors.secondary[300]};
  border-radius: ${theme.borderRadius.md};
  font-size: ${theme.typography.fontSize.sm};
  font-family: ${theme.typography.fontFamily.sans.join(', ')};
  background: white;
  transition: all ${theme.transitions.fast};
  outline: none;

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

const StyledFormSelect = styled.select`
  width: 100%;
  padding: ${theme.spacing[2]} ${theme.spacing[3]};
  border: 1px solid ${theme.colors.secondary[300]};
  border-radius: ${theme.borderRadius.md};
  font-size: ${theme.typography.fontSize.sm};
  font-family: ${theme.typography.fontFamily.sans.join(', ')};
  background: white;
  transition: all ${theme.transitions.fast};
  outline: none;
  cursor: pointer;

  &:focus {
    border-color: ${theme.colors.primary[500]};
    box-shadow: 0 0 0 3px ${theme.colors.primary[500]}20;
  }

  &:hover {
    border-color: ${theme.colors.secondary[400]};
  }
`;

export const FormField = ({ label, children, required = false }) => (
  <StyledFormField>
    <StyledFormLabel>
      {label}
      {required && <span style={{ color: theme.colors.error[500] }}> *</span>}
    </StyledFormLabel>
    {children}
  </StyledFormField>
);

export const FormInput = ({ value, onChange, placeholder, type = 'text', ...props }) => (
  <StyledFormInput
    type={type}
    value={value}
    onChange={onChange}
    placeholder={placeholder}
    {...props}
  />
);

export const FormSelect = ({ value, onChange, options, ...props }) => (
  <StyledFormSelect
    value={value}
    onChange={onChange}
    {...props}
  >
    {options.map(option => (
      <option key={option.value} value={option.value}>
        {option.label}
      </option>
    ))}
  </StyledFormSelect>
);
