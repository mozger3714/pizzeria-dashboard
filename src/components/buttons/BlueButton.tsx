export default function BlueButton({ onClick, children }: any) {
  return (
    <button type="button" className="btn btn-primary btn-sm" onClick={onClick}>
      {children}
    </button>
  );
}
