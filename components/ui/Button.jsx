export default function Button({ children, className = '', ...props }) {
  return (
    <button
      className={`px-4 py-2 bg-sky-600 text-white rounded-lg hover:bg-sky-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all font-medium shadow-sm hover:shadow-md ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
