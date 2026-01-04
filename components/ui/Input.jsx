export default function Input({ className = '', ...props }) {
  return (
    <input
      className={`px-4 py-2.5 border border-slate-300 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-transparent transition-all ${className}`}
      {...props}
    />
  )
}
