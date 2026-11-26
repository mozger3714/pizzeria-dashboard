import styled from 'styled-components';

const StyledDangerButton = styled.button`
  background: linear-gradient(90deg, #ff1744, #d50000);
  color: white;
  border: none;
  border-radius: 30px;
  padding: 12px 28px;
  font-weight: 900;
  letter-spacing: 1px;
  cursor: pointer;
  box-shadow: 0 6px 14px rgba(213, 0, 0, 0.4);

  &:hover {
    transform: scale(1.05);
  }
`;

export default function DangerButton({ onClick, children }: any) {
  return <StyledDangerButton onClick={onClick}>{children}</StyledDangerButton>;
}
