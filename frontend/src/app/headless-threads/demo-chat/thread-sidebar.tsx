"use client";

//#region thread-sidebar (https://docs.copilotkit.ai/google-adk-js/headless-threads, "List and manage threads with useThreads", ThreadSidebar.tsx)
import { useThreads } from "@copilotkit/react-core/v2";

export function ThreadSidebar({ // CHANGED: `export` added so App.tsx can import it (the page shows both in separate files)
  onSelectThread,
}: {
  onSelectThread: (threadId: string) => void;
}) {
  const {
    threads,
    isLoading,
    renameThread,
    archiveThread,
    deleteThread,
  } = useThreads({ agentId: "default" });

  if (isLoading) return <div>Loading...</div>;

  return (
    <div>
      {threads.map((thread) => (
        <div key={thread.id}>
          <button onClick={() => onSelectThread(thread.id)}>
            {thread.name ?? "New conversation"}
          </button>
          <button onClick={() => renameThread(thread.id, "Renamed")}>
            Rename
          </button>
          <button onClick={() => archiveThread(thread.id)}>
            Archive
          </button>
        </div>
      ))}
    </div>
  );
}
//#endregion

// ADDED: "Add pagination for large thread lists" is a fragment of ThreadSidebar.tsx; mounted in a sidebar of its own
export function PaginatedThreadSidebar({ onSelectThread }: { onSelectThread: (threadId: string) => void }) {
  //#region pagination (Add pagination for large thread lists, ThreadSidebar.tsx)
  const {
    threads,
    hasMoreThreads,
    isFetchingMoreThreads,
    fetchMoreThreads,
  } = useThreads({
    agentId: "default",
    limit: 20,
  });
  //#endregion

  return (
    <div>
      {threads.map((thread) => ( // ADDED: the list, as in ThreadSidebar
        <div key={thread.id}>
          <button onClick={() => onSelectThread(thread.id)}>{thread.name ?? "New conversation"}</button>
        </div>
      ))}
      {/* #region pagination-jsx ("In your JSX:") */}
      {hasMoreThreads && (
        <button
          onClick={fetchMoreThreads}
          disabled={isFetchingMoreThreads}
        >
          {isFetchingMoreThreads ? "Loading..." : "Load more"}
        </button>
      )}
      {/* #endregion */}
    </div>
  );
}
