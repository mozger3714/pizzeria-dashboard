import { getStatusName } from '../helpers/utils';

export default function StatusLabel({ status }: any) {
  return (
    <span style={{ fontWeight: 'bold', color: status === 5 ? 'red' : status === 4 ? 'green' : 'orange' }}>
      {getStatusName(status)}
    </span>
  );
}
