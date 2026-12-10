import { Button } from "@/components/ui/button";
import { ThumbsUp } from "lucide-react";
import CommentMenu from "./comment-menu";

export default function CommentActions() {
  return (
    <div className="flex justify-between items-center">
      <div className="flex items-center gap-1">
        <Button
          variant="ghost"
          size="sm"
          className="-ml-2 text-muted-foreground hover:text-primary-hover hover:bg-primary-soft"
        >
          <ThumbsUp size={14} className="transition-all" />
          <span className="text-sm">12</span>
        </Button>
      </div>
      <CommentMenu />
    </div>
  );
}
