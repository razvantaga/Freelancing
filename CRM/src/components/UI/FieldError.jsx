export default function FieldError({ id, message }) {
    if (!message) return null;

    return (
        <p id={id} className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400">
            {message}
        </p>
    );
}
