export default function FormField({
  id,
  label,
  error,
  required,
  children,
  hint,
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-semibold text-primary">
        {label} {required ? <span className="text-warning">*</span> : null}
      </label>
      {children}
      {hint && !error ? <p className="text-xs text-text-secondary">{hint}</p> : null}
      {error ? (
        <p id={`${id}-error`} role="alert" className="text-xs font-medium text-red-600">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export const inputBaseClass =
  "w-full min-h-[44px] rounded-[10px] border border-border bg-white px-4 py-2.5 text-sm text-text-primary placeholder:text-text-secondary/70 focus-visible:outline-2 focus-visible:outline-accent focus:border-accent transition-colors";
