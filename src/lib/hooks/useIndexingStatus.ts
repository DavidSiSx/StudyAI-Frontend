import { useQuery, useQueryClient } from '@tanstack/react-query';
import { DocumentType } from '@/features/documents/components/DocumentCard';
import { fetchDocumentStatusAction } from '@/actions/room.actions';

export function useIndexingStatus(roomId: string, documentId: string, initialStatus: DocumentType['status']) {
  const queryClient = useQueryClient();

  // Polling will only be active if the document is not ready and not in error
  const isPolling = initialStatus === 'pending' || initialStatus === 'indexing';

  return useQuery({
    queryKey: ['document', documentId],
    queryFn: () => fetchDocumentStatusAction(roomId, documentId),
    refetchInterval: (query) => {
      // If the query was successful and status is now ready/error, stop polling
      const status = query.state.data?.status ?? initialStatus;
      if (status === 'ready' || status === 'error') {
        return false;
      }
      return 5000; // Poll every 5 seconds
    },
    enabled: isPolling && !documentId.startsWith('temp-'),
    initialData: undefined, // Let the list be the source of truth initially
    // Update the room's document list in the cache if status changes
    // This is optional but good UX, though typically we just rely on this query's data for the specific card
  });
}
