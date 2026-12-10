//#region Feed types

export enum IsssueCategory {
    Infrastructure = "Infrastructure",
    Sanitation = "Sanitation",
    Electricity = "Electricity",
}

export enum IssueStatus {
    OPEN = "OPEN", // Issues after verification posted and public for other people to see
    PENDING = "PENDING", // After creating issues they wait for verification before posting
    RESOLVED = "RESOLVED", // Issues resolved according to authorities
    CLOSED = "CLOSED", // Issues closed after verifying from author
}

export interface Page {
    number: number; // page index
    size: number; // max item count per page
    totalElements: number; // total items from query
    totalPages: number;
}

export interface IssueFeedDTO {
    id: number;
    title: string;
    status: IssueStatus;
    voteCount: number;
    mediaUrls: string[];
    createdAt: string;
    // Author
    userId: number;
    userName: string;
    profileImageUrl: string;
    // FLAGS
    hasVoted: boolean;
    canVote: boolean;
}

export interface IssuePageResponse {
    content: IssueFeedDTO[];
    page: Page;
}

export interface IssueCardProps {
    // Core Content
    title: string;
    desc: string;
    category: IsssueCategory;

    // Metadata
    id: number;
    authorId: number;
    authorName: string;
    authorImageUrl: string | null;
    createdAt: string;
    status: IssueStatus;
    isResolved: boolean; // TODO: remove this
    severity: string | number;

    // Metrics
    votes: number;
    comments: number;

    // Context
    images: string[];
    address: string;
    hasVoted: boolean;
    canVote: boolean;
    following: boolean; // TODO: add to backend API

    // Actions
    onCommentClick?: () => void; // TODO: remove this
    isDetail?: boolean; // TODO: remove this
    // TODO: inject issue detail dto props
}

export interface MappedIssuePageResponse {
    content: IssueCardProps[];
    page: Page;
}

//#endregion

//#region Feed/[id] types

export interface IssueDetailDTO {
    id: number;
    title: string;
    description: string;
    status: IssueStatus;
    category: IsssueCategory;
    mediaUrls: string[];
    // Location
    city: string;
    state: string;
    coordinate: {
        longitude: number;
        latitude: number;
    };
    // Metadata
    voteCount: number;
    commentCount: number;
    severityScore: number;
    createdAt: string;
    updatedAt: string;
    // Author
    userId: number;
    userName: string;
    profileImageUrl: string;
    // FLAGS
    hasVoted: boolean;
    canVote: boolean;
    canComment: boolean;
    canEdit: boolean;
    canDelete: boolean;
}

export interface IssueDetailData extends IssueCardProps {
    // TODO: Not used
    canComment: boolean;
    canEdit: boolean;
    canDelete: boolean;
    updatedAt: string;
}

export interface CommentPageResponse {
    content: CommentDTO[];
    page: Page;
}

export interface CommentDTO {
    id: number;
    text: string;
    issueId: number; // TODO: not utilized
    parentId: number;
    likeCount: number;
    replyCount: number;
    createdAt: string;
    userid: number; // TODO: not utilized
    username: string;
    profileImage: string;
    hasLiked: boolean;
    canLike: boolean;
    canUpdate: boolean;
    canDelete: boolean;
}

export interface CommentData {
    id: number;
    authorName: string;
    createdAt: string;
    content: string;
    likeCount: number;
    replyCount: number;
    // replies: CommentData[];
    hasLiked: boolean;
    canLike: boolean;
    canUpdate: boolean;
    canDelete: boolean;
}

export interface MappedCommentPageResponse {
    content: CommentData[];
    page: Page;
}

export interface ReplyDTO {
    id: number; // replyId
    text: string;
    issueId: number; // TODO: not utilized
    parentId: number; // commentId
    likeCount: number;
    replyCount: number;
    createdAt: string;
    userid: number; // TODO: not utilized
    username: string;
    profileImage: string;
    hasLiked: boolean;
    canLike: boolean;
    canUpdate: boolean;
    canDelete: boolean;
}

export interface ReplyPageResponse {
    content: ReplyDTO[];
    page: Page;
}

//#endregion
