export default function CloudBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Soft radial glow near the top, like sun through haze */}
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[900px] rounded-full bg-horizon-glow" />

      {/* Cloud blob 1 */}
      <svg
        className="absolute top-10 -left-16 w-[420px] opacity-70 animate-drift-slow dark:opacity-20"
        viewBox="0 0 400 200"
        fill="none"
      >
        <path
          d="M60 140c-33 0-60-23-60-52 0-27 23-49 52-51 8-24 32-41 60-41 27 0 50 15 61 37 6-2 12-3 19-3 30 0 55 22 58 51 25 4 44 25 44 51 0 29-25 52-56 52H60z"
          fill="#7DD3FC"
        />
      </svg>

      {/* Cloud blob 2 */}
      <svg
        className="absolute top-40 right-[-80px] w-[520px] opacity-60 animate-drift dark:opacity-10"
        viewBox="0 0 400 200"
        fill="none"
      >
        <path
          d="M60 140c-33 0-60-23-60-52 0-27 23-49 52-51 8-24 32-41 60-41 27 0 50 15 61 37 6-2 12-3 19-3 30 0 55 22 58 51 25 4 44 25 44 51 0 29-25 52-56 52H60z"
          fill="#0EA5E9"
        />
      </svg>

      {/* Cloud blob 3, lower */}
      <svg
        className="absolute bottom-0 left-1/3 w-[380px] opacity-50 animate-drift-slow dark:opacity-10"
        viewBox="0 0 400 200"
        fill="none"
      >
        <path
          d="M60 140c-33 0-60-23-60-52 0-27 23-49 52-51 8-24 32-41 60-41 27 0 50 15 61 37 6-2 12-3 19-3 30 0 55 22 58 51 25 4 44 25 44 51 0 29-25 52-56 52H60z"
          fill="#E0F2FE"
        />
      </svg>
    </div>
  );
}
