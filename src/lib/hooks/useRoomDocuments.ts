import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { DocumentType } from '@/features/documents/components/DocumentCard';
import { fetchRoomDocumentsAction, uploadDocumentAction, deleteDocumentAction } from '@/actions/room.actions';

export function useRoomDocuments(roomId: string) {
  const queryClient = useQueryClient();

  const documentsQuery = useQuery({
    queryKey: ['rooms', roomId, 'documents'],
    queryFn: () => fetchRoomDocumentsAction(roomId),
  });

  const uploadMutation = useMutation({
    mutationFn: async ({ roomId, file }: { roomId: string, file: File }) => {
      const formData = new FormData();
      formData.append('file', file);
      return uploadDocumentAction(roomId, formData);
    },
    onMutate: async (newDoc) => {
      await queryClient.cancelQueries({ queryKey: ['rooms', roomId, 'documents'] });
      const previousDocs = queryClient.getQueryData<DocumentType[]>(['rooms', roomId, 'documents']);
      
      const tempId = `temp-${Date.now()}`;
      const optimisticDoc: DocumentType = {
        id: tempId,
        title: newDoc.file.name,
        status: 'pending', // matching backend default
        created_at: 'Subiendo...',
        size_bytes: newDoc.file.size,
      };

      queryClient.setQueryData<DocumentType[]>(['rooms', roomId, 'documents'], (old) => {
        return old ? [optimisticDoc, ...old] : [optimisticDoc];
      });

      return { previousDocs, tempId };
    },
    onSuccess: (data, variables, context) => {
      // Reemplazamos el temp por el real
      queryClient.setQueryData<DocumentType[]>(['rooms', roomId, 'documents'], (old) => {
        if (!old) return [data];
        return old.map((doc) => (doc.id === context.tempId ? data : doc));
      });
    },
    onError: (err, newDoc, context) => {
      if (context?.previousDocs) {
        queryClient.setQueryData(['rooms', roomId, 'documents'], context.previousDocs);
      }
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (documentId: string) => {
      return deleteDocumentAction(roomId, documentId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['rooms', roomId, 'documents'] });
    },
  });

  return {
    documents: documentsQuery.data || [],
    isLoading: documentsQuery.isLoading,
    isError: documentsQuery.isError,
    uploadDocument: uploadMutation.mutate,
    isUploading: uploadMutation.isPending,
    deleteDocument: deleteMutation.mutate,
    isDeleting: deleteMutation.isPending,
  };
}
