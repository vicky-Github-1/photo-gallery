
export default function SearchBar({ value, onChange }) {
  return (
    <div className="relative w-full max-w-lg mx-auto">
      {/* Search icon */}
      <svg
        className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-500 pointer-events-none"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        viewBox="0 0 24 24"
      >
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.35-4.35" />
      </svg>

      <input
        type="text"
        value={value}
        onChange={onChange}
        placeholder="Search by author…"
        className="
          w-full pl-11 pr-4 py-3
          bg-stone-900 border border-stone-700
          rounded-xl text-stone-100 placeholder-stone-500
          font-body text-sm
          focus:outline-none focus:border-stone-400
          transition-colors duration-200
        "
      />
    </div>
  )
}