const arrowPaths = {
  out: 'M4 12 12 4M4 4h8v8',
  right: 'M2 8h11M8 3l5 5-5 5',
  up: 'M8 13V2M3 7l5-5 5 5',
  down: 'M8 2v11M3 8l5 5 5-5',
};

export default function Arrow({ direction = 'out', ...props }) {
  return (
    <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true" {...props}>
      <path
        d={arrowPaths[direction]}
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
