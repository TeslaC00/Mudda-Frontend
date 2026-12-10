import {
    CommentData,
    CommentDTO,
    IsssueCategory,
    IssueCardProps,
    IssueDetailData,
    IssueDetailDTO,
    IssueFeedDTO,
    ReplyDTO,
} from "./type";

const getStableRandom = (seed: number) => {
    const x = Math.sin(seed) * 10000;
    return x - Math.floor(x);
};

export function adaptIssueFeedDTO(dto: IssueFeedDTO): IssueCardProps {
    const seed = getStableRandom(dto.id);
    const severities = ["LOW", "MEDIUM", "HIGH", "CRITICAL"];
    const severity = severities[Math.floor(seed * severities.length)];
    const category = IsssueCategory.Infrastructure;

    return {
        id: dto.id,
        authorId: dto.userId,
        title: dto.title,
        desc: "NO Description",
        category: category,
        authorName: dto.userName,
        authorImageUrl: null,
        createdAt: dto.createdAt,
        status: dto.status,
        isResolved: dto.status === "RESOLVED",
        severity: severity,
        votes: dto.voteCount,
        comments: 0,
        images: dto.mediaUrls,
        address: "NO Adress",
        hasVoted: dto.hasVoted,
        canVote: dto.canVote,
        following: false,
    };
}

export function adaptIssueDetailDTO(dto: IssueDetailDTO): IssueDetailData {
    return {
        id: dto.id,
        authorId: dto.userId,
        title: dto.title,
        authorName: dto.userName,
        authorImageUrl: null,
        createdAt: dto.createdAt,
        status: dto.status,
        isResolved: dto.status === "RESOLVED",
        votes: dto.voteCount,
        images: dto.mediaUrls,
        hasVoted: dto.hasVoted,
        canVote: dto.canVote,
        following: false,

        desc: dto.description,
        category: dto.category,
        severity: dto.severityScore,
        address: `${dto.city}, ${dto.state}`,
        comments: dto.commentCount,

        updatedAt: dto.updatedAt,
        canComment: dto.canComment,
        canEdit: dto.canEdit,
        canDelete: dto.canDelete,
    };
}

export function adaptCommentDTO(dto: CommentDTO): CommentData {
    return {
        id: dto.id,
        authorName: dto.username,
        content: dto.text,
        likeCount: dto.likeCount,
        replyCount: dto.replyCount,
        createdAt: dto.createdAt,
        hasLiked: dto.hasLiked,
        canLike: dto.canLike,
        canUpdate: dto.canUpdate,
        canDelete: dto.canDelete,
    };
}

export function adaptReplyDTO(dto: ReplyDTO): CommentData {
    return {
        id: dto.id,
        authorName: dto.username,
        content: dto.text,
        likeCount: dto.likeCount,
        replyCount: dto.replyCount,
        createdAt: dto.createdAt,
        hasLiked: dto.hasLiked,
        canLike: dto.canLike,
        canUpdate: dto.canUpdate,
        canDelete: dto.canDelete,
    };
}
