export function Logo({ className = 'w-8 h-8' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Shield body */}
      <path
        d="M16 2L5 7V14.5C5 21.35 9.7 27.72 16 30C22.3 27.72 27 21.35 27 14.5V7L16 2Z"
        className="fill-blue-600 dark:fill-blue-500"
      />
      {/* Inner shield highlight */}
      <path
        d="M16 4.5L7 8.5V14.5C7 20.28 10.98 25.66 16 27.85C21.02 25.66 25 20.28 25 14.5V8.5L16 4.5Z"
        className="fill-blue-700 dark:fill-blue-600"
      />
      {/* Checkmark */}
      <path
        d="M13.5 18.5L10.5 15.5L9 17L13.5 21.5L23 12L21.5 10.5L13.5 18.5Z"
        className="fill-white dark:fill-zinc-100"
      />
    </svg>
  );
}
