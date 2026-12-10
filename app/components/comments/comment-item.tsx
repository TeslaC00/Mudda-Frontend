"use client";

import { useState } from "react";
import { Collapsible, CollapsibleContent } from "@/components/ui/collapsible";
import { CommentInput } from "./comment-input";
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
    const [showInput, setShowInput] = useState(false);

    return (
        <div className="flex gap-3 py-2">
            <AvatarWrapper name={authorName} />
            <div className="flex-1">
                {/* Header */}
                <CommentHeader authorName={authorName} createdAt={createdAt} />
                <p className="text-sm text-foreground">{content}</p>

                {/* Footer */}
                <CommentActions toggleInput={() => setShowInput(!showInput)} />

                {/* Reply input */}
                <Collapsible open={showInput}>
                    <CollapsibleContent
                        className="overflow-hidden data-[state=open]:animate-fade-slide-down
          data-[state=closed]:animate-fade-slide-up"
                    >
                        <CommentInput />
                    </CollapsibleContent>
                </Collapsible>
            </div>
        </div>
    );
}
