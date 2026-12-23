interface AmanahLogoProps {
  className?: string;
}

export function AmanahLogo({ className = 'h-8 w-8' }: AmanahLogoProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M32 5L9 13.5V30.5C9 45.2 18.8 55.3 32 59.5C45.2 55.3 55 45.2 55 30.5V13.5L32 5Z"
        className="fill-[#006B47] dark:fill-[#0E7F59]"
      />
      <path
        d="M32 9.5L13.5 16.5V30.2C13.5 42.3 21.3 50.8 32 54.5C42.7 50.8 50.5 42.3 50.5 30.2V16.5L32 9.5Z"
        className="stroke-white/20"
        strokeWidth="1.5"
      />
      <path
        d="M20.5 45L28.8 18.5H35.2L43.5 45H36.8L35 38.4H29L27.2 45H20.5ZM30.3 33.4H33.7L32 26.8L30.3 33.4Z"
        fill="#FFFFFF"
      />
      <rect x="24.5" y="34.2" width="15" height="3.2" rx="1" fill="#E3A42B" />
    </svg>
  );
}
