export default function MetaMaskIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Cabeça da raposa */}
      <path
        d="M12 2L15 8L21 8L16.5 12L18 18L12 14.5L6 18L7.5 12L3 8L9 8L12 2Z"
        fill="currentColor"
      />
      {/* Olhos */}
      <circle cx="10" cy="10" r="1.5" fill="white" />
      <circle cx="14" cy="10" r="1.5" fill="white" />
      {/* Nariz */}
      <path d="M12 12L11.5 13L12.5 13Z" fill="white" />
    </svg>
  );
}
