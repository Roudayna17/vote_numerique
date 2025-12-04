import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { usePoll } from '../context/PollContext';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../hooks/useNotification';

const Vote = () => {
  const { pollId } = useParams();
  const navigate = useNavigate();
  const { polls, userVotes, addVote } = usePoll();
  const { user } = useAuth();
  const { addNotification } = useNotification();
  
  const [selectedOption, setSelectedOption] = useState(null);

  const poll = polls.find(p => p.id === pollId);
  
  if (!poll) {
    return (
      <div className="page active">
        <h2>Sondage non trouvé</h2>
        <p>Le sondage que vous cherchez n'existe pas ou a été supprimé.</p>
        <button onClick={() => navigate('/')} className="btn btn-primary">
          Retour à l'accueil
        </button>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="page active">
        <h2>Connexion requise</h2>
        <p>Vous devez être connecté pour voter.</p>
        <button onClick={() => navigate('/login')} className="btn btn-primary">
          Se connecter
        </button>
      </div>
    );
  }

  const hasVoted = userVotes[poll.id];
  const isActive = new Date(poll.endDate) > new Date();
  const creator = poll.creatorName || 'Anonyme';

  const handleVote = () => {
    if (selectedOption === null) {
      addNotification('Veuillez sélectionner une option', 'error');
      return;
    }
    
    addVote(pollId, selectedOption, user.id);
    addNotification('Votre vote a été enregistré avec succès!', 'success');
    navigate(`/results/${pollId}`);
  };

  if (hasVoted) {
    return (
      <div className="page active">
        <h2>Vous avez déjà voté</h2>
        <p>Vous avez déjà participé à ce sondage.</p>
        <button 
          onClick={() => navigate(`/results/${pollId}`)}
          className="btn btn-primary"
        >
          Voir les résultats
        </button>
        <button 
          onClick={() => navigate('/community')}
          className="btn btn-secondary"
        >
          Voir d'autres sondages
        </button>
      </div>
    );
  }

  if (!isActive) {
    return (
      <div className="page active">
        <h2>Sondage terminé</h2>
        <p>Ce sondage n'est plus actif. Vous ne pouvez plus voter.</p>
        <button 
          onClick={() => navigate(`/results/${pollId}`)}
          className="btn btn-primary"
        >
          Voir les résultats
        </button>
      </div>
    );
  }

  return (
    <div className="page active">
      <h2>{poll.title}</h2>
      
      <div className="vote-info">
        <p><strong>Créé par:</strong> {poll.anonymous ? 'Anonyme' : creator}</p>
        <p><strong>Mode:</strong> {poll.anonymous ? 'Vote anonyme' : 'Vote public'}</p>
        <p><strong>Total votes actuels:</strong> {poll.totalVotes || 0}</p>
      </div>
      
      <div className="vote-options">
        <h3>Choisissez une option:</h3>
        {poll.options.map((option, index) => (
          <div
            key={index}
            className={`vote-option ${selectedOption === index ? 'selected' : ''}`}
            onClick={() => setSelectedOption(index)}
          >
            {option.text}
          </div>
        ))}
      </div>
      
      <div className="vote-actions">
        <button
          className="btn btn-success"
          onClick={handleVote}
          disabled={selectedOption === null}
        >
          Confirmer mon vote
        </button>
        <button
          className="btn btn-secondary"
          onClick={() => navigate(-1)}
        >
          Retour
        </button>
      </div>
      
      <div className="vote-note">
        <p>⚠️ Vous ne pourrez pas modifier votre vote après confirmation.</p>
      </div>
    </div>
  );
};

export default Vote;