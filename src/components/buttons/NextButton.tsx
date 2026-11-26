export default function NextButton({ onClick, text, disabled }: any) {
  return (
    <div style={{ textAlign: 'right', marginTop: 40 }}>
      <button className="next-btn" onClick={onClick} disabled={disabled}>
        {text || 'NEXT'} &rarr;
      </button>
    </div>
  );
}
