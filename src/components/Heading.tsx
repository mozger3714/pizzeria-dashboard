import styled from 'styled-components';

const H2 = styled.h2`
  font-family: 'Open Sans', sans-serif;
  font-weight: 800;
  font-size: 34px;
  color: #bf360c;
  margin: 0 0 32px 0;
  border-bottom: 4px solid #ffccbc;
  padding-bottom: 12px;
`;

export default function Heading({ children }: any) {
  return <H2>{children}</H2>;
}
