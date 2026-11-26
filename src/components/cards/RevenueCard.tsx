import styled from 'styled-components';
import moment from 'moment';

const Wrapper = styled.div`
  background: linear-gradient(135deg, #ff6f00 0%, #ff8f00 50%, #ffca28 100%);
  border-radius: 24px;
  padding: 40px;
  color: white;
  box-shadow: 0 10px 30px rgba(255, 111, 0, 0.35);
`;

const Big = styled.div`
  font-size: 48px;
  font-weight: 900;
  font-family: 'Lato', sans-serif;
`;

export default function RevenueCard({ orders, currency }: any) {
  let revenue = 0;
  let today = 0;
  orders.forEach((o: any) => {
    revenue = revenue + o.total;
    if (moment(o.createdAt).isSame(moment(), 'day')) {
      today = today + o.total;
    }
  });

  return (
    <Wrapper>
      <div style={{ fontSize: 14, textTransform: 'uppercase', letterSpacing: 3 }}>Total revenue</div>
      <Big>
        {currency}
        {revenue}
      </Big>
      <div>
        Today: {currency}
        {today}
      </div>
    </Wrapper>
  );
}
