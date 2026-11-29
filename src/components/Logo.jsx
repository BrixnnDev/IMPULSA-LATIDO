export default function Logo({ className = 'w-10 h-10' }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 200 200"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M24 146 L52 96 L68 124 L92 78 L112 114 C118 96 114 78 96 62 C110 68 122 82 126 98 L108 134 L88 100 L66 142 L50 116 L24 146 Z"
        fill="#14213D"
      />
      <path
        d="M126 98 C142 82 158 64 172 44 C166 72 150 96 128 112 L126 98 Z"
        fill="#D62828"
      />
      <path
        d="M96 142 C126 140 150 120 154 90 C144 96 138 102 134 106 C130 122 114 136 96 142 Z"
        fill="#D62828"
      />
      <circle cx="132" cy="64" r="11" fill="#14213D" />
      <circle cx="132" cy="43" r="5.5" fill="#E56B6F" />
    </svg>
  )
}
