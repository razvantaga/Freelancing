import Button from '@/components/UI/Button';
import Icon from '@/components/UI/Icon';
import CommentAvatar from './CommentAvatar';

export default function CommentItem({ comment, onReply, isReply = false }) {
    return (
        <div className="flex gap-4">
            <CommentAvatar initials={comment.initials} />

            <div className="min-w-0 flex-1">
                <div className="mb-2 flex flex-wrap items-center gap-2">
                    <span className="text-sm font-medium text-brand">
                        {comment.name}
                    </span>

                    <span className="text-xs text-brand-muted">
                        · {comment.date}
                    </span>
                </div>

                <p className="text-sm leading-7 text-brand-muted">
                    {comment.text}
                </p>

                {!isReply && (
                    <Button
                        type="button"
                        onClick={() => onReply(comment)}
                        className="mt-3 inline-flex items-center gap-2 text-xs text-brand-muted transition-colors hover:text-brand"
                    >
                        <Icon name="reply" size={14} />
                        Reply
                    </Button>
                )}
            </div>
        </div>
    );
}
