const paths = {
  arrow: (
    <>
      <path d="M7 17 17 7M7 7h10v10" />
    </>
  ),
  down: <path d="M12 5v14m-7-7 7 7 7-7" />,
  menu: (
    <>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </>
  ),
  close: <path d="m6 6 12 12M18 6 6 18" />,
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </>
  ),
  phone: (
    <path d="M6.6 3.8 9 3.3a1.8 1.8 0 0 1 2 1.1l1 2.4a1.8 1.8 0 0 1-.4 2l-1.3 1.3a14.6 14.6 0 0 0 3.6 3.6l1.3-1.3a1.8 1.8 0 0 1 2-.4l2.4 1a1.8 1.8 0 0 1 1.1 2l-.5 2.4a2.1 2.1 0 0 1-2 1.6A15.7 15.7 0 0 1 3.4 5.8a2.1 2.1 0 0 1 1.6-2Z" />
  ),
  linkedin: (
    <>
      <path d="M6.5 9v9M6.5 6.5v.1M10.5 18v-5a3 3 0 0 1 6 0v5M10.5 9v9" />
      <rect x="3" y="3" width="18" height="18" rx="4" />
    </>
  ),
  github: (
    <>
      <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 6v-3.9a3.4 3.4 0 0 0-1-2.7c3.3-.4 6.8-1.6 6.8-7.2a5.6 5.6 0 0 0-1.5-3.9 5.2 5.2 0 0 0-.1-3.8S18 .4 15 2.4a13.4 13.4 0 0 0-7 0C5  .4 3.8 1.5 3.8 1.5a5.2 5.2 0 0 0-.1 3.8 5.6 5.6 0 0 0-1.5 3.9c0 5.6 3.5 6.8 6.8 7.2a3.4 3.4 0 0 0-1 2.7V22" />
    </>
  ),
  check: <path d="m5 12 4 4L19 6" />,
};

export default function Icon({ name, size = 18, className = "" }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  );
}
