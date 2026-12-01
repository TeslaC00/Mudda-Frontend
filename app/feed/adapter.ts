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
    // Randomly pick a severity based on ID
    const severities = ["LOW", "MEDIUM", "HIGH", "CRITICAL"];
    const severity = severities[Math.floor(seed * severities.length)];

    // Randomly pick a category
    // const categories = [
    //     "INFRASTRUCTURE",
    //     "SANITATION",
    //     "ELECTRICITY",
    //     "PUBLIC SAFETY",
    // ];
    // const category = categories[Math.floor(seed * categories.length)];

    const category = IsssueCategory.Infrastructure;

    // const mockAddress =
    //     seed > 0.5 ? "Sector 20, Gurugram" : "Cyber City, DLF Phase 2";
    // const mockDesc = `This is a reported issue regarding ${dto.title.toLowerCase()}... (ID #${dto.id})`;
    // const mockCommentCount = Math.floor(seed * 20);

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
    // const mockAuthorNames = [
    //     "Ravi Kumar",
    //     "Anita Desai",
    //     "System",
    //     "Arjun Singh",
    // ];
    // const authorId = Math.floor(
    //     getStableRandom(dto.author_id) / mockAuthorNames.length,
    // );

    // const mockAuthorName = mockAuthorNames[authorId];
    // const mockReplies: CommentData[] =
    //     dto.reply_count === 0
    //         ? []
    //         : Array.from({ length: dto.reply_count }, (_, index) => ({
    //               id: index,
    //               authorName: "Arjun Singh",
    //               content: "Thanks! Please share it.",
    //               createdAt: "4h ago",
    //               likeCount: 1,
    //               replyCount: 0,
    //               replies: [],
    //               hasLiked: false,
    //               canLike: false,
    //               canUpdate: false,
    //               canDelete: false,
    //           }));

    return {
        id: dto.id,
        authorName: dto.username,
        content: dto.text,
        likeCount: dto.likeCount,
        replyCount: dto.replyCount,
        // replies: mockReplies,
        createdAt: dto.createdAt,
        hasLiked: dto.hasLiked,
        canLike: dto.canLike,
        canUpdate: dto.canUpdate,
        canDelete: dto.canDelete,
    };
}

export function adaptReplyDTO(dto: ReplyDTO): CommentData {
    // const mockAuthorNames = [
    //     "Ravi Kumar",
    //     "Anita Desai",
    //     "System",
    //     "Arjun Singh",
    // ];
    // const authorId = Math.floor(
    //     getStableRandom(dto.author_id) / mockAuthorNames.length,
    // );
    // const mockAuthorName = mockAuthorNames[authorId];

    return {
        id: dto.id,
        authorName: dto.username,
        content: dto.text,
        likeCount: dto.likeCount,
        replyCount: dto.replyCount,
        // replies: [],
        createdAt: dto.createdAt,
        hasLiked: dto.hasLiked,
        canLike: dto.canLike,
        canUpdate: dto.canUpdate,
        canDelete: dto.canDelete,
    };
}
