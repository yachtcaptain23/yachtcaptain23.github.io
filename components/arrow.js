export default function Arrow({ direction = 'right' }) {
  const paths = {
    right: 'M3 8h10M9 4l4 4-4 4',
    down: 'M8 3v10M4 9l4 4 4-4',
    external: 'M4 12l8-8M6 4h6v6',
    left: 'M13 8H3M7 4L3 8l4 4',
  };
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d={paths[direction]} />
    </svg>
  );
}
