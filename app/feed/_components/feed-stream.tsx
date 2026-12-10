"use client";

import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import { MappedIssuePageResponse } from "../type";
import IssueCard from "@/app/components/issue-card";
import { useIssuesInfinite } from "@/app/hooks/use-issues";


export default function FeedStream({ initialFeed }: { initialFeed: MappedIssuePageResponse }) {

  const { issues, error, isLoading, isValidating, hasMore, loadMore } = useIssuesInfinite(initialFeed);

  if (!issues.length) return <p>No issues found in your area!</p>;

  return (
    <section>
      <div className="py-2 space-y-4">
        <div className="space-y-2">
          {issues.map((issue) => (
            <IssueCard key={issue.id} {...issue} />
          ))}
        </div>

        <div className="flex justify-center py-6">
          {hasMore && (
            <Button
              variant={"outline"}
              className="w-full max-x-xs"
              onClick={loadMore}
              disabled={isLoading || isValidating}
            >
              {isLoading || isValidating ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Fetching Issues...
                </>
              ) : (
                "Show More Issues"
              )}
            </Button>
          )}

          {!hasMore && (
            <p className="text-sm text-muted-foreground">
              You've reached the end of the feed.
            </p>
          )}

          {error && (
            <p className="text-sm text-muted-foreground">
              {error}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
