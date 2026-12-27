const monogram = (letter) => (
  <svg viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="10" fill="currentColor" opacity="0.12" />
    <text
      x="12"
      y="17"
      textAnchor="middle"
      fontSize="11"
      fontWeight="800"
      fill="currentColor"
      fontFamily="Sora, sans-serif"
    >
      {letter}
    </text>
  </svg>
);

const icons = {
  React: (
    <svg viewBox="-11.5 -10.23 23 20.46" fill="currentColor">
      <circle r="2.05" />
      <g stroke="currentColor" strokeWidth="1" fill="none">
        <ellipse rx="11" ry="4.2" />
        <ellipse rx="11" ry="4.2" transform="rotate(60)" />
        <ellipse rx="11" ry="4.2" transform="rotate(120)" />
      </g>
    </svg>
  ),
  Tailwind: (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C13.4 10.55 14.6 11 16 11c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35C14.6 6.45 13.4 6 12 6zM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C8.4 16.55 9.6 17 11 17c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35C9.4 12.45 8.4 12 7 12z" />
    </svg>
  ),
  'Node.js': (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2l8.66 5v10L12 22 3.34 17V7L12 2z" opacity="0.18" />
      <path d="M12 2l8.66 5v10L12 22 3.34 17V7L12 2z" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <text x="12" y="16" textAnchor="middle" fontSize="9" fontWeight="800" fill="currentColor" fontFamily="Sora, sans-serif">N</text>
    </svg>
  ),
  Python: (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M11.9 2c-2.2 0-3.9.9-3.9 3v2h4v.6H6.2c-2 0-3.7 1.8-3.7 4 0 2.2 1.5 3.9 3.7 3.9h1.8V14c0-2.2 1.7-3.4 3.7-3.4h3.9c1.9 0 2.9-1.2 2.9-2.9V5c0-2-1.6-3-3.5-3h-2.1zm-2 1.6a1 1 0 110 2 1 1 0 010-2z" />
      <path d="M12.1 22c2.2 0 3.9-.9 3.9-3v-2h-4v-.6h5.7c2 0 3.7-1.8 3.7-4 0-2.2-1.5-3.9-3.7-3.9h-1.8V10c0 2.2-1.7 3.4-3.7 3.4H6.7c-1.9 0-2.9 1.2-2.9 2.9v3.1c0 2 1.6 3 3.5 3h2.1zm2-1.6a1 1 0 110-2 1 1 0 010 2z" />
    </svg>
  ),
  Figma: (
    <svg viewBox="0 0 38 57" fill="currentColor">
      <path d="M19 28.5a9.5 9.5 0 119.5 9.5h-9.5V28.5z" />
      <path d="M19 0a9.5 9.5 0 010 19h-9.5V9.5A9.5 9.5 0 0119 0z" />
      <path d="M0 47.5A9.5 9.5 0 019.5 57V38h-9.5v9.5z" />
      <path d="M0 28.5A9.5 9.5 0 019.5 38H19V19H9.5A9.5 9.5 0 010 28.5z" />
      <path d="M0 9.5A9.5 9.5 0 019.5 19H19V0H9.5A9.5 9.5 0 000 9.5z" />
    </svg>
  ),
  WordPress: monogram('W'),
  'Adobe Photoshop': monogram('Ps'),
  'Microsoft 365': monogram('365'),
  Windows: monogram('⊞'),
  TypeScript: monogram('TS'),
  AWS: monogram('AWS'),
  Docker: monogram('D'),
  GraphQL: monogram('GQL'),
  PostgreSQL: monogram('Pg'),
  MongoDB: monogram('M'),
  Firebase: monogram('Fb'),
};

export default function TechIcon({ name }) {
  return icons[name] || monogram(name.slice(0, 2));
}
