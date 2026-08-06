export default function FieldWrapper({ icon: Icon, children, error }) {
  return (
    <div>
      <div className="relative">
        <Icon
          className={`pointer-events-none absolute left-4 top-4 h-5 w-5 transition duration-200 ${
            error ? "text-red-400" : "text-slate-400"
          }`}
        />
        {children}
      </div>
      {error && (
        <p className="mt-1.5 text-xs font-semibold text-red-500">{error}</p>
      )}
    </div>
  );
}
