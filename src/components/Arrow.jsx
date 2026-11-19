export default function Arrow({ diagonal = false }) {
  return (
    <svg className="arrow-icon" width="18" height="18" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={diagonal ? 'M6 18 18 6M8 6h10v10' : 'M4 12h15m-6-6 6 6-6 6'} />
    </svg>
  );
}
