export default function GreenButton(props: any) {
  return (
    <button
      onClick={props.onClick}
      style={{
        background: '#4caf50',
        color: 'white',
        borderRadius: '6px',
        padding: '8px 14px',
        border: 'none',
        fontSize: 13,
        cursor: 'pointer',
      }}
    >
      {props.children}
    </button>
  );
}
