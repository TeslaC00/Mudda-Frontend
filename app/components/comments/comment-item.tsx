"use client";

import CommentHeader from "./comment-header";
import CommentActions from "./comment-actions";
import AvatarWrapper from "../avatar-wrapper";

export default function CommentItem({
    authorName,
    createdAt,
    content,
}: {
    authorName: string;
    createdAt: string;
    content: string;
}) {
    return (
        <div className="flex gap-3 py-2">
            <AvatarWrapper name={authorName} />
            <div className="flex-1">
                {/* Header */}
                <CommentHeader authorName={authorName} createdAt={createdAt} />
                <p className="text-sm text-foreground">{content}</p>

                {/* Footer */}
                <CommentActions />
            </div>
        </div>
    );
}
