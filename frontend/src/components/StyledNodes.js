import styled from 'styled-components';
import { theme } from '../theme';

export const StyledBaseNode = styled.div`
  width: 220px;
  min-height: 100px;
  background: ${theme.colors.neutral[50]};
  border: 2px solid ${props => props.nodeColor || theme.colors.secondary[200]};
  border-radius: ${theme.borderRadius.xl};
  box-shadow: ${theme.shadows.lg};
  font-family: ${theme.typography.fontFamily.sans.join(', ')};
  transition: all ${theme.transitions.normal};
  position: relative;
  overflow: hidden;

  &:hover {
    transform: translateY(-2px);
    box-shadow: ${theme.shadows.xl};
    border-color: ${props => props.nodeColor || theme.colors.primary[400]};
  }

  &:focus-within {
    border-color: ${props => props.nodeColor || theme.colors.primary[500]};
    box-shadow: 0 0 0 3px ${props => props.nodeColor ? `${props.nodeColor}20` : `${theme.colors.primary[500]}20`};
  }
`;

export const NodeHeader = styled.div`
  background: linear-gradient(135deg, ${props => props.nodeColor || theme.colors.primary[500]} 0%, ${props => props.nodeColor ? `${props.nodeColor}dd` : `${theme.colors.primary[600]}`} 100%);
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

export const NodeTitle = styled.span`
  font-weight: ${theme.typography.fontWeight.semibold};
  font-size: ${theme.typography.fontSize.sm};
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
`;

export const NodeStatus = styled.span`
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

export const NodeContent = styled.div`
  padding: ${theme.spacing[4]};
  background: white;
  min-height: 60px;
`;

export const FormField = styled.div`
  margin-bottom: ${theme.spacing[3]};
  
  &:last-child {
    margin-bottom: 0;
  }
`;

export const FormLabel = styled.label`
  display: block;
  font-size: ${theme.typography.fontSize.xs};
  font-weight: ${theme.typography.fontWeight.medium};
  color: ${theme.colors.secondary[700]};
  margin-bottom: ${theme.spacing[1]};
  text-transform: uppercase;
  letter-spacing: 0.05em;
`;

export const FormInput = styled.input`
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
    border-color: ${props => props.nodeColor || theme.colors.primary[500]};
    box-shadow: 0 0 0 3px ${props => props.nodeColor ? `${props.nodeColor}20` : `${theme.colors.primary[500]}20`};
  }

  &:hover {
    border-color: ${theme.colors.secondary[400]};
  }

  &::placeholder {
    color: ${theme.colors.secondary[400]};
  }
`;

export const FormSelect = styled.select`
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
    border-color: ${props => props.nodeColor || theme.colors.primary[500]};
    box-shadow: 0 0 0 3px ${props => props.nodeColor ? `${props.nodeColor}20` : `${theme.colors.primary[500]}20`};
  }

  &:hover {
    border-color: ${theme.colors.secondary[400]};
  }
`;

export const StyledHandle = styled.div`
  width: 12px;
  height: 12px;
  background: ${props => props.color || theme.colors.primary[500]};
  border: 2px solid white;
  border-radius: 50%;
  box-shadow: ${theme.shadows.md};
  transition: all ${theme.transitions.fast};
  cursor: pointer;

  &:hover {
    transform: scale(1.2);
    box-shadow: ${theme.shadows.lg};
  }

  &.react-flow__handle {
    border: 2px solid white;
    box-shadow: ${theme.shadows.md};
  }
`;

export const NodeIcon = styled.div`
  position: absolute;
  top: ${theme.spacing[2]};
  right: ${theme.spacing[2]};
  font-size: ${theme.typography.fontSize.lg};
  opacity: 0.7;
  color: white;
`;

export const NodeDescription = styled.div`
  font-size: ${theme.typography.fontSize.xs};
  color: ${theme.colors.secondary[500]};
  margin-top: ${theme.spacing[2]};
  font-style: italic;
`;
