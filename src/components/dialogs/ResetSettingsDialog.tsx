import { Modal } from 'antd';

export default function ResetSettingsDialog({ open, onCancel, onOk }: any) {
  return (
    <Modal title="Reset settings" open={open} onCancel={onCancel} onOk={onOk} okText="Reset" okButtonProps={{ danger: true }} zIndex={2000}>
      <p>All settings will be restored to default values. Are you sure?</p>
    </Modal>
  );
}
