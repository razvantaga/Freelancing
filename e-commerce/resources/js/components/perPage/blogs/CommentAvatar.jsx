export default function CommentAvatar({ initials }) {
    return (
        <div
            aria-hidden="true"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-light text-xs font-medium text-brand"
        >
            {initials}
        </div>
    );
}
