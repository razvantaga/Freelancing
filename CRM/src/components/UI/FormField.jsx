import { Controller } from "react-hook-form";
import FieldError from "./FieldError";

const labelClass = "text-xs font-bold text-zinc-700 dark:text-zinc-200";
const inputClass =
    "mt-1.5 h-11 w-full border bg-white px-4 text-sm text-zinc-800 outline-none transition focus:ring-4 dark:bg-zinc-900 dark:text-zinc-100";
// Textareas get a slight radius, single-line fields are square
const radiusClass = (Component) => (Component === "textarea" ? "rounded-sm" : "rounded-none");

export default function FormField({
    as: Component = "input",
    children,
    className = "",
    control,
    id,
    label,
    name,
    required = false,
    type = "text",
    wrapperClassName = "",
    ...props
}) {
    const fieldId = id ?? name;
    const errorId = `${fieldId}-error`;

    return (
        <div className={wrapperClassName}>
            <label className={labelClass} htmlFor={fieldId}>
                {label}
                {required && (
                    <span aria-hidden="true" className="text-rose-500">
                        {" "}
                        *
                    </span>
                )}
            </label>
            <Controller
                name={name}
                control={control}
                render={({ field, fieldState }) => {
                    const componentProps = {
                        ...props,
                        ...field,
                        id: fieldId,
                        required,
                        "aria-invalid": fieldState.invalid,
                        "aria-describedby": fieldState.error ? errorId : undefined,
                        className: `${inputClass} ${radiusClass(Component)} ${
                            fieldState.invalid
                                ? "border-rose-500 focus:border-rose-500 focus:ring-rose-500/10"
                                : "border-zinc-200 focus:border-orange-600 focus:ring-orange-500/15 dark:border-zinc-700"
                        } ${className}`,
                    };

                    return (
                        <>
                            {Component === "input" ? (
                                <Component {...componentProps} type={type} />
                            ) : (
                                <Component {...componentProps}>{children}</Component>
                            )}
                            <FieldError id={errorId} message={fieldState.error?.message} />
                        </>
                    );
                }}
            />
        </div>
    );
}
