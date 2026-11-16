import { useId, type ComponentProps, type ReactNode } from "react";

const control =
  "w-full rounded-lg border border-tinta/25 bg-white px-3 py-2.5 text-tinta placeholder:text-gris aria-invalid:border-alerta";

interface CampoBase {
  label: string;
  error?: string;
  ayuda?: string;
}

function Campo({
  id,
  label,
  error,
  ayuda,
  children,
}: CampoBase & { id: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      {children}
      {ayuda && !error && (
        <p id={`${id}-ayuda`} className="text-sm text-gris">
          {ayuda}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="text-sm font-medium text-alerta">
          {error}
        </p>
      )}
    </div>
  );
}

function describedBy(id: string, error?: string, ayuda?: string) {
  if (error) return `${id}-error`;
  return ayuda ? `${id}-ayuda` : undefined;
}

export function TextField({ label, error, ayuda, id, className = "", ...props }: CampoBase & ComponentProps<"input">) {
  const generado = useId();
  const campoId = id ?? generado;
  return (
    <Campo id={campoId} label={label} error={error} ayuda={ayuda}>
      <input
        id={campoId}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(campoId, error, ayuda)}
        className={`${control} ${className}`}
        {...props}
      />
    </Campo>
  );
}

export function TextAreaField({ label, error, ayuda, id, className = "", ...props }: CampoBase & ComponentProps<"textarea">) {
  const generado = useId();
  const campoId = id ?? generado;
  return (
    <Campo id={campoId} label={label} error={error} ayuda={ayuda}>
      <textarea
        id={campoId}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(campoId, error, ayuda)}
        className={`${control} min-h-24 ${className}`}
        {...props}
      />
    </Campo>
  );
}

export function SelectField({ label, error, ayuda, id, className = "", children, ...props }: CampoBase & ComponentProps<"select">) {
  const generado = useId();
  const campoId = id ?? generado;
  return (
    <Campo id={campoId} label={label} error={error} ayuda={ayuda}>
      <select
        id={campoId}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(campoId, error, ayuda)}
        className={`${control} ${className}`}
        {...props}
      >
        {children}
      </select>
    </Campo>
  );
}
