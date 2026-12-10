import { CommentData, IsssueCategory, IssueCardProps, IssueDetailData, IssueStatus, MappedIssuePageResponse } from "../feed/type";
import { AccountInfo } from "../types/user";

const gCategory = IsssueCategory.Infrastructure;
const gStatus = IssueStatus.OPEN;

const getStableRandom = (seed: number) => {
    const x = Math.sin(seed) * 10000;
    return x - Math.floor(x);
};

export const mockUser: AccountInfo = {
    username: "Vikas"
}

export const mockIssueCards: IssueCardProps[] = [
    {
        id: getStableRandom(101),
        authorId: 12,
        title: "Large pothole on Oak Street",
        desc: "NO Description",
        category: gCategory,
        authorName: "Jordan Lee",
        authorImageUrl: null,
        createdAt: "2026-04-12T09:30:00.000Z",
        status: gStatus,
        isResolved: false,
        severity: "HIGH",
        votes: 18,
        comments: 0,
        images: ["https://plus.unsplash.com/premium_photo-1796222356702-2049dd2155c9?q=80&w=1129&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"],
        address: "NO Adress",
        hasVoted: false,
        canVote: true,
        following: false,
    },
    {
        id: 102,
        authorId: 27,
        title: "Streetlight out near the park",
        desc: "NO Description",
        category: gCategory,
        authorName: "Sam Rivera",
        authorImageUrl: null,
        createdAt: "2026-04-10T18:15:00.000Z",
        status: gStatus,
        isResolved: false,
        severity: "MEDIUM",
        votes: 7,
        comments: 0,
        images: [],
        address: "NO Adress",
        hasVoted: true,
        canVote: false,
        following: false,
    },
];

export const mockIssuePage: MappedIssuePageResponse = {
    page: {
        number: 0,
        size: 2,
        totalElements: 2,
        totalPages: 1
    },
    content: mockIssueCards
}

export const mockIssueDetail: IssueDetailData = {
    id: 101,
    authorId: 12,
    title: "Large pothole on Oak Street",
    authorName: "Jordan Lee",
    authorImageUrl: null,
    createdAt: "2026-04-12T09:30:00.000Z",
    status: gStatus,
    isResolved: false,
    votes: 18,
    images: ["https://images.unsplash.com/photo-1793448534030-46fbf1d7e6a6?q=80&w=1199&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"],
    hasVoted: false,
    canVote: true,
    following: false,

    desc: "A deep pothole is making it difficult for cars and bikes to pass safely.",
    category: gCategory,
    severity: "HIGH",
    address: "Springfield, IL",
    comments: 2,

    updatedAt: "2026-04-13T14:05:00.000Z",
    canComment: true,
    canEdit: false,
    canDelete: false,
};

export const mockComments: CommentData[] = [
    {
        id: 201,
        authorName: "Taylor Morgan",
        content: "I reported this last week too.",
        likeCount: 3,
        replyCount: 1,
        createdAt: "2026-04-12T11:00:00.000Z",
        hasLiked: false,
        canLike: true,
        canUpdate: false,
        canDelete: false,
    },
];

export const mockReplies: CommentData[] = [
    {
        id: 301,
        authorName: "Jordan Lee",
        content: "I added another photo from the opposite side.",
        likeCount: 2,
        replyCount: 0,
        createdAt: "2026-04-12T11:45:00.000Z",
        hasLiked: false,
        canLike: true,
        canUpdate: true,
        canDelete: true,
    },
];

export const mockIssueUpdates = [
    {
        id: 1,
        title: "Official Site Inspection",
        desc: "An engineer from the PWD visited the site this morning. They have marked the area with yellow tape.",
        date: "Yesterday",
        type: "official",
        author: "PWD Engineer",
        likes: 45,
        isMajor: true,
        images: [
            "https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?q=80&w=1000",
        ],
        comments: [
            {
                id: 1,
                authorName: "Resident A",
                content: "I saw them, they left at 2 PM.",
                createdAt: "1h",
                likes: 2,
                replies: [
                    {
                        id: 2,
                        authorName: "Arjun Singh",
                        content: "Thanks! Please share it.",
                        createdAt: "4h ago",
                        likes: 1,
                    },
                ],
            },
            {
                id: 3,
                authorName: "Official Rep",
                content: "We will return tomorrow with more equipment.",
                createdAt: "30m",
                likes: 5,
                replies: [],
            },
            {
                id: 4,
                authorName: "Resident A",
                content: "I saw them, they left at 2 PM.",
                createdAt: "1h",
                likes: 2,
                replies: [
                    {
                        id: 5,
                        authorName: "Arjun Singh",
                        content: "Thanks! Please share it.",
                        createdAt: "4h ago",
                        likes: 1,
                    },
                ],
            },
            {
                id: 6,
                authorName: "Official Rep",
                content: "We will return tomorrow with more equipment.",
                createdAt: "30m",
                likes: 5,
                replies: [],
            },
            {
                id: 7,
                authorName: "Resident A",
                content: "I saw them, they left at 2 PM.",
                createdAt: "1h",
                likes: 2,
                replies: [
                    {
                        id: 8,
                        authorName: "Arjun Singh",
                        content: "Thanks! Please share it.",
                        createdAt: "4h ago",
                        likes: 1,
                    },
                ],
            },
            {
                id: 9,
                authorName: "Official Rep",
                content: "We will return tomorrow with more equipment.",
                createdAt: "30m",
                likes: 5,
                replies: [],
            },
        ],
    },
    {
        id: 10,
        title: "Reality Check: No Work Yet",
        desc: "It has been 24 hours since the inspection, but no machinery has arrived yet. Traffic is still bad.",
        date: "2 hours ago",
        type: "citizen",
        author: "Ravi Kumar",
        likes: 12,
        isMajor: false,
        images: [
            "https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?q=80&w=1000",
            "https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?q=80&w=1000",
        ],
    },
];
