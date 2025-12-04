import React from 'react';
import { usePoll } from '../context/PollContext';
import { useAuth } from '../context/AuthContext';
import PollCard from '../components/PollCard';
import { useNotification } from '../hooks/useNotification';
import { useNavigate } from 'react-router-dom';

const MyPolls = () => {
  const { polls, deletePoll } = usePoll();
  const { user } = useAuth();
  const { addNotification } = useNotification();
  const navigate = useNavigate();

  if (!user) {
    return (
      <div className="page active">
        <h2>Mes sondages</h2>
        <div className="empty-state">
          <div className="empty-icon">🔒</div>
          <h3>Connexion requise</h3>
          <p>Vous devez être connecté pour voir vos sondages.</p>
          <button 
            onClick={() => navigate('/login')}
            className="btn btn-primary"
          >
            Se connecter
          </button>
        </div>
      </div>
    );
  }

  const myPolls = polls.filter(poll => poll.creatorId === user.id);

  const handleDeletePoll = (pollId) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer ce sondage? Cette action est irréversible.')) {
      deletePoll(pollId);
      addNotification('Sondage supprimé avec succès', 'success');
    }
  };

  return (
    <div className="page active">
      <h2>Mes sondages ({myPolls.length})</h2>
      <div className="polls-list">
        {myPolls.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📊</div>
            <h3>Aucun sondage créé</h3>
            <p>Créez votre premier sondage pour commencer.</p>
            <button 
              onClick={() => navigate('/create')}
              className="btn btn-primary"
            >
              Créer un sondage
            </button>
          </div>
        ) : (
          myPolls.map(poll => (
            <div key={poll.id} className="poll-item">
              <PollCard poll={poll} showCreator={false} />
              <button
                className="btn btn-danger delete-btn"
                onClick={() => handleDeletePoll(poll.id)}
              >
                Supprimer
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default MyPolls;