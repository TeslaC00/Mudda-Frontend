import { PROFILE } from "../lib/api";
import { apiServer } from "../lib/api-server";
import { mockIssueDetail, mockComments, mockIssuePage } from "../lib/mocks";
import {
    adaptCommentDTO,
    adaptIssueDetailDTO,
    adaptIssueFeedDTO,
} from "./adapter";
import {
    CommentPageResponse,
    IssuePageResponse,
    MappedIssuePageResponse,
    CommentData,
    IssueDetailData,
    IssueDetailDTO
} from "./type";

export async function getIssueFeed(): Promise<MappedIssuePageResponse> {
    if (PROFILE === "dev") return mockIssuePage;
    try {
        const data = await apiServer.get<IssuePageResponse>("api/v1/issues");

        return {
            page: data.page,
            content: data.content.map(adaptIssueFeedDTO),
        };
    } catch (error) {
        console.error("Error fetching feed:", error);
        return {
            page: {
                number: 0,
                size: 0,
                totalElements: 0,
                totalPages: 0,
            },
            content: [],
        };
    }
}

export async function getIssueById(issueId: number): Promise<IssueDetailData> {
    if (PROFILE === "dev") return mockIssueDetail;
    try {
        const data = await apiServer.get<IssueDetailDTO>(`api/v1/issues/${issueId}`);
        return adaptIssueDetailDTO(data);
    } catch (error) {
        console.error(`Error fetching issue ${issueId}:`, error);
        throw error;
    }
}

// TODO: unify comments and replies response types
export async function getCommentsByIssueId(
    issueId: number,
): Promise<CommentData[]> {
    if (PROFILE === "dev") return mockComments;
    try {
        const data = await apiServer.get<CommentPageResponse>(`api/v1/issues/${issueId}/comments`);
        return data.content.map(adaptCommentDTO);
    } catch (error) {
        console.error(`Error fetching comments for issue ${issueId}:`, error);
        throw error;
    }
}
