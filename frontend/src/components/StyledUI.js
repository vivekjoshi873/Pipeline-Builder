import styled from 'styled-components';
import { theme } from '../theme';

export const MainContainer = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, ${theme.colors.secondary[50]} 0%, ${theme.colors.secondary[100]} 100%);
  font-family: ${theme.typography.fontFamily.sans.join(', ')};
`;

export const CanvasContainer = styled.div`
  width: 100vw;
  height: 70vh;
  background: ${theme.colors.neutral[50]};
  position: relative;
  overflow: hidden;
  
  .react-flow {
    background: ${theme.colors.neutral[50]};
  }
  
  .react-flow__background {
    background-color: ${theme.colors.secondary[100]};
    background-image: 
      radial-gradient(circle, ${theme.colors.secondary[200]} 1px, transparent 1px);
    background-size: 20px 20px;
  }
  
  .react-flow__controls {
    background: white;
    border: 1px solid ${theme.colors.secondary[200]};
    border-radius: ${theme.borderRadius.lg};
    box-shadow: ${theme.shadows.lg};
    
    button {
      background: white;
      border: none;
      color: ${theme.colors.secondary[600]};
      transition: all ${theme.transitions.fast};
      
      &:hover {
        background: ${theme.colors.secondary[50]};
        color: ${theme.colors.secondary[800]};
      }
    }
  }
  
  .react-flow__minimap {
    background: white;
    border: 1px solid ${theme.colors.secondary[200]};
    border-radius: ${theme.borderRadius.lg};
    box-shadow: ${theme.shadows.lg};
  }
  
  .react-flow__edge {
    .react-flow__edge-path {
      stroke: ${theme.colors.secondary[400]};
      stroke-width: 2;
    }
    
    &.react-flow__edge-selected .react-flow__edge-path {
      stroke: ${theme.colors.primary[500]};
      stroke-width: 3;
    }
  }
  
  .react-flow__edge-text {
    font-size: ${theme.typography.fontSize.xs};
    font-weight: ${theme.typography.fontWeight.medium};
    fill: ${theme.colors.secondary[600]};
  }
`;

export const SubmitContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: ${theme.spacing[6]};
  background: linear-gradient(135deg, ${theme.colors.secondary[100]} 0%, ${theme.colors.secondary[200]} 100%);
  border-top: 1px solid ${theme.colors.secondary[300]};
`;

export const StyledSubmitButton = styled.button`
  background: linear-gradient(135deg, ${theme.colors.primary[500]} 0%, ${theme.colors.primary[600]} 100%);
  color: white;
  border: none;
  padding: ${theme.spacing[3]} ${theme.spacing[8]};
  border-radius: ${theme.borderRadius.xl};
  font-size: ${theme.typography.fontSize.lg};
  font-weight: ${theme.typography.fontWeight.semibold};
  font-family: ${theme.typography.fontFamily.sans.join(', ')};
  cursor: pointer;
  transition: all ${theme.transitions.normal};
  box-shadow: ${theme.shadows.lg};
  position: relative;
  overflow: hidden;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  min-width: 200px;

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
    box-shadow: ${theme.shadows.xl};
    background: linear-gradient(135deg, ${theme.colors.primary[600]} 0%, ${theme.colors.primary[700]} 100%);
    
    &::before {
      left: 100%;
    }
  }

  &:active {
    transform: translateY(0);
    box-shadow: ${theme.shadows.lg};
  }

  &:disabled {
    background: ${theme.colors.secondary[300]};
    color: ${theme.colors.secondary[500]};
    cursor: not-allowed;
    transform: none;
    box-shadow: ${theme.shadows.sm};
  }
`;

export const LoadingSpinner = styled.div`
  display: inline-block;
  width: 20px;
  height: 20px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-radius: 50%;
  border-top-color: white;
  animation: spin 1s ease-in-out infinite;
  margin-right: ${theme.spacing[2]};

  @keyframes spin {
    to { transform: rotate(360deg); }
  }
`;

export const StatusMessage = styled.div`
  position: fixed;
  top: ${theme.spacing[4]};
  right: ${theme.spacing[4]};
  background: ${props => {
    switch(props.type) {
      case 'success': return theme.colors.success[500];
      case 'error': return theme.colors.error[500];
      case 'warning': return theme.colors.warning[500];
      default: return theme.colors.primary[500];
    }
  }};
  color: white;
  padding: ${theme.spacing[3]} ${theme.spacing[4]};
  border-radius: ${theme.borderRadius.lg};
  box-shadow: ${theme.shadows.xl};
  font-weight: ${theme.typography.fontWeight.medium};
  z-index: 1000;
  animation: slideIn 0.3s ease-out;

  @keyframes slideIn {
    from {
      transform: translateX(100%);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }
`;

export const NodeTypeIndicator = styled.div`
  position: absolute;
  top: -8px;
  right: -8px;
  width: 24px;
  height: 24px;
  background: ${props => props.color || theme.colors.primary[500]};
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: ${theme.typography.fontSize.xs};
  color: white;
  font-weight: ${theme.typography.fontWeight.bold};
  box-shadow: ${theme.shadows.md};
  border: 2px solid white;
`;

export const ConnectionLine = styled.div`
  position: absolute;
  pointer-events: none;
  z-index: 1000;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(45deg, transparent 30%, ${theme.colors.primary[500]} 50%, transparent 70%);
    animation: shimmer 2s infinite;
  }
  
  @keyframes shimmer {
    0% { transform: translateX(-100%); }
    100% { transform: translateX(100%); }
  }
`;
