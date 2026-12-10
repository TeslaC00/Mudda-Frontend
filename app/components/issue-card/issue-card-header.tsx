import { CardHeader, CardTitle } from "@/components/ui/card";
import TimeAgo from "@/app/components/time-ago";
import { Badge } from "@/components/ui/badge";
import { IssueCardProps } from "@/app/feed/type";
import AvatarWrapper from "../avatar-wrapper";

export default function IssueCardHeader({
    authorId,
    authorName,
    authorImageUrl,
    createdAt,
    category,
    status,
}: IssueCardProps) {
    // TODO: use severity-badge component for different color severity
    // TODO: use cardAction for card badges
    return (
        <CardHeader className="flex justify-between relative z-10">
            <div
                id="card-user-info"
                className="flex gap-3"
                data-author-id={authorId}
            >
                <AvatarWrapper
                    name={authorName}
                    size="lg"
                    src={authorImageUrl}
                />
                <div>
                    <CardTitle className="text-sm font-bold">
                        {authorName}
                    </CardTitle>
                    <div className="flex gap-1 items-center">
                        <TimeAgo
                            timestamp={createdAt}
                            className="text-xs text-slate-600"
                        />
                        <span>•</span>
                        <Badge variant="ghost" className="rounded-sm bg-accent">
                            <span>{category}</span>
                        </Badge>
                    </div>
                </div>
            </div>
            <Badge
                variant="secondary"
                className="bg-yellow-200 font-bold uppercase rounded-sm"
            >
                {status}
            </Badge>
        </CardHeader>
    );
}
