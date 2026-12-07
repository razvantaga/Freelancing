import { useState } from 'react';

import FormField from '@/components/common/FormField';
import Button from '@/components/UI/Button';
import Icon from '@/components/UI/Icon';
import Input from '@/components/UI/Input';
import { initialBlogCommentFormData, initialComments } from '@/lib/data';
import CommentItem from './CommentItem';

export default function CommentsSection() {
    const [comments, setComments] = useState(initialComments);
    const [replyTo, setReplyTo] = useState(null);

    const [formData, setFormData] = useState(initialBlogCommentFormData);

    const commentCount = comments.reduce(
        (total, comment) => total + 1 + comment.replies.length,
        0,
    );

    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((currentData) => ({
            ...currentData,
            [name]: value,
        }));
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        const newComment = {
            id: Date.now(),
            initials: formData.name
                .trim()
                .split(/\s+/)
                .slice(0, 2)
                .map((part) => part[0].toUpperCase())
                .join(''),
            name: formData.name.trim(),
            date: new Intl.DateTimeFormat('en', {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
            }).format(new Date()),
            text: formData.comment.trim(),
        };

        if (replyTo) {
            setComments((currentComments) =>
                currentComments.map((comment) =>
                    comment.id === replyTo.id
                        ? {
                              ...comment,
                              replies: [...comment.replies, newComment],
                          }
                        : comment,
                ),
            );
        } else {
            setComments((currentComments) => [
                ...currentComments,
                { ...newComment, replies: [] },
            ]);
        }

        setFormData(initialBlogCommentFormData);

        setReplyTo(null);
    };

    const handleReply = (comment) => {
        setReplyTo(comment);

        document
            .getElementById('commentText')
            ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    };

    return (
        <section
            aria-labelledby="commentsTitle"
            className="mt-16 border-t border-brand/10 pt-10"
        >
            <div className="mb-8 flex items-center justify-between gap-4">
                <h2
                    id="commentsTitle"
                    className="font-display text-2xl text-brand sm:text-3xl"
                >
                    Comments
                </h2>

                <span className="text-xs text-brand-muted">
                    {commentCount} comments
                </span>
            </div>

            <ul className="mb-12 space-y-8">
                {comments.map((comment) => (
                    <li key={comment.id}>
                        <CommentItem comment={comment} onReply={handleReply} />

                        {comment.replies.length > 0 && (
                            <ul className="mt-6 ml-5 space-y-6 border-l border-brand/15 pl-5 sm:ml-8 sm:pl-7">
                                {comment.replies.map((reply) => (
                                    <li key={reply.id}>
                                        <CommentItem comment={reply} isReply />
                                    </li>
                                ))}
                            </ul>
                        )}
                    </li>
                ))}
            </ul>

            <div className="border-t border-brand/10 pt-10">
                <div className="mb-7">
                    <p className="mb-2 text-[10px] tracking-[0.18em] text-brand-muted uppercase">
                        Join the conversation
                    </p>

                    <h3 className="font-display text-2xl text-brand">
                        {replyTo
                            ? `Reply to ${replyTo.name}`
                            : 'Leave a comment'}
                    </h3>

                    {replyTo && (
                        <Button
                            type="button"
                            onClick={() => setReplyTo(null)}
                            className="mt-2 text-xs text-brand-muted underline underline-offset-4 hover:text-brand"
                        >
                            Cancel reply
                        </Button>
                    )}
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <FormField id="commentName" label="Name">
                            <Input
                                id="commentName"
                                name="name"
                                type="text"
                                autoComplete="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                                className="w-full border border-brand/15 bg-white px-4 py-3 text-sm text-brand outline-none placeholder:text-brand-muted/50 focus:border-brand"
                                placeholder="Your name"
                            />
                        </FormField>

                        <FormField
                            id="commentEmail"
                            label={
                                <>
                                    Email{' '}
                                    <span className="font-normal text-brand-muted">
                                        (not published)
                                    </span>
                                </>
                            }
                        >
                            <Input
                                id="commentEmail"
                                name="email"
                                type="email"
                                autoComplete="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                className="w-full border border-brand/15 bg-white px-4 py-3 text-sm text-brand outline-none placeholder:text-brand-muted/50 focus:border-brand"
                                placeholder="your@email.com"
                            />
                        </FormField>
                    </div>

                    <FormField id="commentText" label="Comment">
                        <textarea
                            id="commentText"
                            name="comment"
                            rows={5}
                            minLength={5}
                            value={formData.comment}
                            onChange={handleChange}
                            required
                            className="w-full resize-y border border-brand/15 bg-white px-4 py-3 text-sm text-brand outline-none placeholder:text-brand-muted/50 focus:border-brand"
                            placeholder="Share your thoughts..."
                        />
                    </FormField>

                    <Button
                        type="submit"
                        className="inline-flex items-center gap-3 bg-brand px-8 py-4 text-xs tracking-[0.14em] text-white uppercase transition-colors hover:bg-brand/85"
                    >
                        {replyTo ? 'Post reply' : 'Post comment'}
                        <Icon name="arrow" size={16} />
                    </Button>

                    <p className="text-xs leading-5 text-brand-muted">
                        Your email address will not be published.
                    </p>
                </form>
            </div>
        </section>
    );
}
