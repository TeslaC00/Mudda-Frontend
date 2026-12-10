import useSWRInfinite from "swr/infinite";
import { adaptCommentDTO } from "../feed/adapter";
import { MappedCommentPageResponse, CommentPageResponse } from "../feed/type";
import { apiClient } from "../lib/api-client";
import { mockComments } from "../lib/mocks";
import { PROFILE } from "../lib/api";

const commentFetcher = async ([issueId, params]: [number, string,]): Promise<MappedCommentPageResponse> => {
    const fullUrl = `api/v1/issues/${issueId}/comments?${params}`;
    const response = await apiClient.get<CommentPageResponse>(fullUrl);

    return {
        page: response.page,
        content: response.content.map(adaptCommentDTO),
    };
};

export default function useCommentsInfinite(
    issueId: number,
    pageSize: number,
    initialComments?: MappedCommentPageResponse) {
    if (PROFILE === "dev") return { comments: mockComments, error: false, isLoading: false, isValidating: false, hasMore: false, loadMore: () => { } }
    // TODO: show top comment on feed
    const getKey = (
        pageIndex: number,
        previousPageData: MappedCommentPageResponse | null,
    ) => {
        if (
            previousPageData &&
            previousPageData.page.number + 1 >= previousPageData.page.totalPages
        )
            return null;
        return [issueId, `page=${pageIndex}&size=${pageSize}`];
    };

    const { data, error, setSize, isLoading, isValidating } = useSWRInfinite(
        getKey,
        commentFetcher, // TODO: unify comment and reply response
        { fallbackData: [initialComments], revalidateFirstPage: false },
        // TODO: add revalidation time for all fetches
    );

    if (data?.[0]) {
        const page = data[0].page;
        const hasMore = page.number < page.totalPages - 1;
        const comments = data[0].content;
        const loadMore = () => setSize((currentSize) => currentSize + 1);
        return { comments, error, isLoading, isValidating, hasMore, loadMore }
    } else {
        return { comments: [], error, isLoading, isValidating, hasMore: false, loadMore: () => { } }
    }
}