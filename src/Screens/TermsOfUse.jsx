export default function TermsOfUse({ onBack }) {
  return (
    <div style={{ padding: '40px 20px', fontFamily: 'Arial' }}>
      <button onClick={onBack} style={{ border: 'none', background: 'none', fontSize: '15px', fontWeight: 'bold', cursor: 'pointer', color: '#0d5c45' }}>
        ← Back
      </button>
      <h1 style={{ textAlign: 'center', marginTop: '40px' }}>Terms of Use</h1>
    </div>
  )
}