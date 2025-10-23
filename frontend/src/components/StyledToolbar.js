import styled from 'styled-components';
import { theme } from '../theme';

export const ToolbarContainer = styled.div`
  background: linear-gradient(135deg, ${theme.colors.secondary[50]} 0%, ${theme.colors.secondary[100]} 100%);
  border-bottom: 1px solid ${theme.colors.secondary[200]};
  padding: ${theme.spacing[4]} ${theme.spacing[6]};
  box-shadow: ${theme.shadows.sm};
  position: sticky;
  top: 0;
  z-index: 100;
`;

export const ToolbarTitle = styled.h1`
  font-family: ${theme.typography.fontFamily.sans.join(', ')};
  font-size: ${theme.typography.fontSize['2xl']};
  font-weight: ${theme.typography.fontWeight.bold};
  color: ${theme.colors.secondary[800]};
  margin: 0 0 ${theme.spacing[4]} 0;
  text-align: center;
`;

export const NodeGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  gap: ${theme.spacing[3]};
  max-width: 1200px;
  margin: 0 auto;
`;

export const NodeCategory = styled.div`
  margin-bottom: ${theme.spacing[6]};
`;

export const CategoryTitle = styled.h3`
  font-family: ${theme.typography.fontFamily.sans.join(', ')};
  font-size: ${theme.typography.fontSize.sm};
  font-weight: ${theme.typography.fontWeight.semibold};
  color: ${theme.colors.secondary[600]};
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin: 0 0 ${theme.spacing[3]} 0;
  padding-left: ${theme.spacing[2]};
`;

export const StyledDraggableNode = styled.div`
  cursor: grab;
  min-width: 100px;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  border-radius: ${theme.borderRadius.lg};
  background: ${props => props.nodeColor || theme.colors.primary[500]};
  color: white;
  font-weight: ${theme.typography.fontWeight.medium};
  font-size: ${theme.typography.fontSize.sm};
  text-align: center;
  box-shadow: ${theme.shadows.md};
  transition: all ${theme.transitions.normal};
  border: 2px solid transparent;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
    transition: left ${theme.transitions.slow};
  }

  &:hover {
    transform: translateY(-2px);
    box-shadow: ${theme.shadows.lg};
    border-color: rgba(255, 255, 255, 0.3);
    
    &::before {
      left: 100%;
    }
  }

  &:active {
    cursor: grabbing;
    transform: translateY(0);
    box-shadow: ${theme.shadows.md};
  }

  &:focus {
    outline: none;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.5);
  }
`;

export const NodeIcon = styled.div`
  font-size: ${theme.typography.fontSize.lg};
  margin-bottom: ${theme.spacing[1]};
  opacity: 0.9;
`;

export const NodeLabel = styled.span`
  font-size: ${theme.typography.fontSize.xs};
  font-weight: ${theme.typography.fontWeight.medium};
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
`;
