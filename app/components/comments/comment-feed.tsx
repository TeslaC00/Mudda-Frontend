"use client";

import { MappedCommentPageResponse } from "@/app/feed/type";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import CommentItem from "./comment-item";
import useCommentsInfinite from "@/app/hooks/use-comments";

export default function CommentFeed({
    issueId,
    pageSize = 3,
    initialComments = undefined,
}: {
    issueId: number;
    pageSize?: number;
    initialComments?: MappedCommentPageResponse;
}) {
    // TODO: show top comment on feed

    // const getKey = (
    //     pageIndex: number,
    //     previousPageData: MappedCommentPageResponse | null,
    // ) => {
    //     if (
    //         previousPageData &&
    //         previousPageData.page.number + 1 >= previousPageData.page.totalPages
    //     )
    //         return null;
    //     return [issueId, `page=${pageIndex}&size=${pageSize}`];
    // };

    // const { data, size, setSize, isLoading, isValidating } = useSWRInfinite(
    //     getKey,
    //     commentFetcher, // TODO: unify comment and reply response
    //     { fallbackData: [initialComments], revalidateFirstPage: false },
    //     // TODO: add revalidation time for all fetches
    // );

    const { comments, error, isLoading, isValidating, hasMore, loadMore } = useCommentsInfinite(issueId, pageSize, initialComments);

    if (isLoading || isValidating)
        // TODO: adapt using initial data makes isLoading true for start
        return (
            <div className="flex gap-2 text-xs text-muted-foreground pl-4">
                <span>Loading </span>
                <Loader2 className="h-4 w-4 animate-spin" />
            </div>
        );
    // if (isLoading && !data)
    //     // TODO: adapt using initial data makes isLoading true for start
    //     return (
    //         <div className="flex gap-2 text-xs text-muted-foreground pl-4">
    //             <span>Loading </span>
    //             <Loader2 className="h-4 w-4 animate-spin" />
    //         </div>
    //     );

    // const comments = data ? data.flatMap((page) => page?.content ?? []) : [];
    // const lastPage = data ? data[data.length - 1] : null;
    // const hasMore =
    //     lastPage && lastPage.page.number + 1 < lastPage.page.totalPages;

    return (
        <div className="mt-1 px-2 border-slate-200 space-y-6">
            {comments.map((comment) => (
                <CommentItem
                    key={comment.id}
                    authorName={comment.authorName}
                    createdAt={comment.createdAt}
                    content={comment.content}
                />
            ))}

            {isLoading || isValidating && (
                <div className="flex justify-center py-2">
                    <Loader2
                        size={14}
                        className="animate-spin text-muted-foreground"
                    />
                </div>
            )}

            {hasMore && !isValidating && (
                <Button
                    variant="link"
                    size="sm"
                    onClick={loadMore}
                    className="text-xs text-muted-foreground"
                >
                    Show more comments
                </Button>
            )}

            {error && (<p className="text-xs text-muted-foreground">{error}</p>)}
        </div>
    );
}
