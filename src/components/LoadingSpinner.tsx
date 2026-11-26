import styled, { keyframes } from 'styled-components';

const spin = keyframes`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`;

const Circle = styled.div`
  width: 48px;
  height: 48px;
  border: 6px solid #ffe0b2;
  border-top: 6px solid #ff6d00;
  border-radius: 50%;
  animation: ${spin} 0.8s linear infinite;
  margin: 80px auto;
`;

export default function LoadingSpinner() {
  return <Circle />;
}
