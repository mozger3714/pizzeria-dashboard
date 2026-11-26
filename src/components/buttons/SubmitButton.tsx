import { Button } from 'antd';

export default function SubmitButton({ onClick, children, loading }: any) {
  return (
    <Button type="primary" size="large" onClick={onClick} loading={loading} style={{ marginTop: 24 }}>
      {children || 'Submit'}
    </Button>
  );
}
