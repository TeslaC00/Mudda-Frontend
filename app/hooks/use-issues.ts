import useSWRInfinite from "swr/infinite";
import { adaptIssueFeedDTO } from "../feed/adapter";
import { IssuePageResponse, MappedIssuePageResponse } from "../feed/type";
import { apiClient } from "../lib/api-client";
import { mockIssueCards } from "../lib/mocks";
import { PROFILE } from "../lib/api";

const PAGE_SIZE = 10;

const issueFetcher = async (url: string): Promise<MappedIssuePageResponse> => {
    const response = await apiClient.get<IssuePageResponse>(url);
    return {
        page: response.page,
        content: response.content.map(adaptIssueFeedDTO),
    };
};

const getKey = (
    pageIndex: number,
    previousPageData: MappedIssuePageResponse | null,
) => {
    // TODO: backend return some way to check has more in each page
    if (previousPageData && !previousPageData.content.length) return null;
    return `api/v1/issues?page=${pageIndex}&size=${PAGE_SIZE}`;
};

export function useIssuesInfinite(initialFeed?: MappedIssuePageResponse) {
    if (PROFILE === "dev") return {
        issues: mockIssueCards, error: undefined, isLoading: false, isValidating: false, hasMore: false, loadMore: () => { }
    };
    const { data, error, setSize, isLoading, isValidating } = useSWRInfinite(
        getKey,
        issueFetcher,
        { fallbackData: [initialFeed], revalidateFirstPage: false },
        // TODO: robust logic for initial data fetching or skipping on client
    );

    if (data?.[0]) {
        const page = data[0].page;
        const hasMore = page.number < page.totalPages - 1;
        const issues = data[0].content;
        const loadMore = () => setSize((currentSize) => currentSize + 1);
        return {
            issues, error, isLoading, isValidating, hasMore, loadMore
        }
    }
    else {
        return {
            issues: [], error, isLoading, isValidating, hasMore: false, loadMore: () => { }
        };
    }
}
