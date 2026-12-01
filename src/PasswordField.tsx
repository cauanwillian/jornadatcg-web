import { useId, useState } from "react";
import type { InputHTMLAttributes } from "react";

export function PasswordField(
  props: Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "id">,
) {
  const id = useId();
  const [visible, setVisible] = useState(false);
  return (
    <div className="password-field">
      <label htmlFor={id}>Senha</label>
      <div className="password-control">
        <input {...props} id={id} type={visible ? "text" : "password"} />
        <button
          type="button"
          className="password-visibility"
          disabled={props.disabled}
          aria-controls={id}
          aria-pressed={visible}
          aria-label={visible ? "Ocultar senha" : "Mostrar senha"}
          onClick={() => setVisible((value) => !value)}
        >
          {visible ? "Ocultar" : "Mostrar"}
        </button>
      </div>
    </div>
  );
}
