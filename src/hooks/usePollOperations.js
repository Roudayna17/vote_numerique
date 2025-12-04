// hooks/usePollOperations.js
import { useCallback } from 'react';
import { usePoll } from '../context/PollContext';
import { useNotification } from '../context/NotificationContext';

export const usePollOperations = () => {
  const { addPoll, deletePoll } = usePoll();
  const { addNotification } = useNotification();

  const createPoll = useCallback((pollData) => {
    try {
      const poll = {
        ...pollData,
        id: `poll_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        createdAt: new Date().toISOString(),
        totalVotes: 0
      };
      
      addPoll(poll);
      addNotification('Sondage créé avec succès!', 'success');
      return poll;
    } catch (error) {
      addNotification('Erreur lors de la création du sondage', 'error');
      throw error;
    }
  }, [addPoll, addNotification]);

  const removePoll = useCallback((pollId) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer ce sondage ?')) {
      deletePoll(pollId);
      addNotification('Sondage supprimé', 'info');
    }
  }, [deletePoll, addNotification]);

  return { createPoll, removePoll };
};