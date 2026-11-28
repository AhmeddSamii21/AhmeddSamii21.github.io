const shapes = {
  whatsapp: (
    <>
      <path d="M20 11.5a8 8 0 0 1-11.8 7L4 19.5l1-4A8 8 0 1 1 20 11.5Z" />
      <path d="M9.2 8.2c.3 2 1.8 3.5 3.8 3.8l1-1.7 2 1.1c-.5 1.2-1.3 2.2-2.4 2.8-1.9 1-4.2.7-5.8-.9-1.6-1.6-1.9-3.9-.9-5.8.6-1.1 1.6-1.9 2.8-2.4l1.1 2-1.7 1.1Z" />
    </>
  ),
  phone: <path d="M6.6 3h3l1.5 4-2 1.4a12 12 0 0 0 5.5 5.5l1.4-2 4 1.5v3a2 2 0 0 1-2.2 2A16 16 0 0 1 4 6.2 2 2 0 0 1 6.6 3Z" />,
  email: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3.5 6.5 8.5 6 8.5-6" />
    </>
  ),
  github: (
    <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5a3 3 0 0 0-.8-2.3c2.7-.3 5.5-1.3 5.5-6A4.6 4.6 0 0 0 18.4 6 4.3 4.3 0 0 0 18.3 2.8S17.2 2.4 15 4a12 12 0 0 0-6 0C6.8 2.4 5.7 2.8 5.7 2.8A4.3 4.3 0 0 0 5.6 6 4.6 4.6 0 0 0 4.3 9.2c0 4.7 2.8 5.7 5.5 6A3 3 0 0 0 9 17.5V21" />
  ),
  linkedin: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4" />
    </>
  ),
  facebook: <path d="M15 3h-2a4 4 0 0 0-4 4v3H7v4h2v7h4v-7h3l1-4h-4V7a1 1 0 0 1 1-1h1V3Z" />,
  link: (
    <>
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18" />
    </>
  ),
}

export default function ContactIcon({ id, size = 22 }) {
  const shape = shapes[id] || shapes.link

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {shape}
    </svg>
  )
}
