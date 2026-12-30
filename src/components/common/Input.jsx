import { forwardRef } from "react";
import { HiExclamationCircle } from "react-icons/hi";

const Input = forwardRef(({ label, id, error, icon: Icon, type = "text", ...props }, ref) => (
  <div className="w-full">
    {label && <label htmlFor={id} className="label">{label}</label>}
    <div className="relative">
      {Icon && <Icon className={`pointer-events-none absolute left-3.5 top-1/2 size-5 -translate-y-1/2 ${error ? "text-coral" : "text-lagoon"}`} />}
      <input
        id={id}
        ref={ref}
        type={type}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`field ${Icon ? "!pl-11" : ""} ${error ? "!border-coral" : ""}`}
        {...props}
      />
    </div>
    {error && (
      <p id={`${id}-error`} className="mt-2 flex items-center gap-1.5 text-sm font-semibold text-coral-deep">
        <HiExclamationCircle className="size-4 flex-shrink-0" /> {error.message}
      </p>
    )}
  </div>
));

Input.displayName = "Input";

export default Input;
