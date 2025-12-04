import React, { useState } from 'react';
import { usePoll } from '../context/PollContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Community = () => {
  const { polls } = usePoll();
  const { user, allUsers } = useAuth();
  const navigate = useNavigate();
  
  const [filter, setFilter] = useState('all');
  const [sortBy, setSortBy] = useState('newest');

  // Filtrer les sondages
  let communityPolls = user 
    ? polls.filter(poll => poll.creatorId !== user.id)
    : polls;

  // Appliquer les filtres
  if (filter === 'active') {
    communityPolls = communityPolls.filter(poll => new Date(poll.endDate) > new Date());
  } else if (filter === 'ended') {
    communityPolls = communityPolls.filter(poll => new Date(poll.endDate) <= new Date());
  }

  // Appliquer le tri
  communityPolls.sort((a, b) => {
    switch (sortBy) {
      case 'newest':
        return new Date(b.createdAt) - new Date(a.createdAt);
      case 'mostVotes':
        return (b.totalVotes || 0) - (a.totalVotes || 0);
      case 'endingSoon':
        return new Date(a.endDate) - new Date(b.endDate);
      default:
        return 0;
    }
  });

  // Statistiques
  const stats = {
    totalPolls: communityPolls.length,
    activePolls: communityPolls.filter(p => new Date(p.endDate) > new Date()).length,
    totalVotes: communityPolls.reduce((sum, poll) => sum + (poll.totalVotes || 0), 0),
    totalUsers: allUsers.length
  };

  const CommunityPollCard = ({ poll }) => {
    const { userVotes } = usePoll();
    const { getUserById } = useAuth();
    
    const creator = getUserById(poll.creatorId);
    const hasVoted = userVotes[poll.id];
    const isActive = new Date(poll.endDate) > new Date();
    const daysRemaining = Math.max(0, Math.ceil((new Date(poll.endDate) - new Date()) / (1000 * 60 * 60 * 24)));

    const handleVote = () => {
      if (!user) {
        navigate('/login');
        return;
      }
      navigate(`/vote/${poll.id}`);
    };

    const handleViewResults = () => {
      navigate(`/results/${poll.id}`);
    };

    return (
      <div className="community-card">
        <div className="poll-header">
          <div className="poll-creator">
            <div className="creator-avatar">
              {creator?.name?.charAt(0) || '?'}
            </div>
            <div className="creator-info">
              <span className="creator-name">{creator?.name || 'Anonyme'}</span>
              <span className="poll-date">
                {new Date(poll.createdAt).toLocaleDateString('fr-FR')}
              </span>
            </div>
          </div>
          <div className="poll-status">
            <span className={`status-badge ${isActive ? 'active' : 'ended'}`}>
              {isActive ? `${daysRemaining}j restant` : 'Terminé'}
            </span>
          </div>
        </div>
        
        <div className="poll-body">
          <h4 className="poll-title">{poll.title}</h4>
          <div className="poll-meta">
            <span>📊 {poll.totalVotes || 0} votes</span>
            <span>🗳️ {poll.options.length} options</span>
            <span>{poll.anonymous ? '👤 Anonyme' : '👁️ Public'}</span>
          </div>
        </div>
        
        <div className="poll-actions">
          <button 
            className={`btn ${hasVoted ? 'btn-secondary' : 'btn-primary'}`}
            onClick={handleVote}
            disabled={hasVoted || !isActive}
          >
            {hasVoted ? 'Déjà voté' : isActive ? 'Participer' : 'Terminé'}
          </button>
          <button 
            className="btn btn-secondary"
            onClick={handleViewResults}
          >
            Voir résultats
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="page active">
      <div className="community-header">
        <h2>Communauté VoteNum</h2>
        <p>Découvrez et participez aux sondages créés par la communauté</p>
      </div>

      {/* Statistiques */}
      <div className="community-stats">
        <div className="stat-card">
          <h3>{stats.totalPolls}</h3>
          <p>Sondages publics</p>
        </div>
        <div className="stat-card">
          <h3>{stats.activePolls}</h3>
          <p>Sondages actifs</p>
        </div>
        <div className="stat-card">
          <h3>{stats.totalVotes}</h3>
          <p>Votes totaux</p>
        </div>
        <div className="stat-card">
          <h3>{stats.totalUsers}</h3>
          <p>Membres</p>
        </div>
      </div>

      {/* Filtres et tris */}
      <div className="community-controls">
        <div className="filters">
          <span>Filtrer :</span>
          <button 
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            Tous
          </button>
          <button 
            className={`filter-btn ${filter === 'active' ? 'active' : ''}`}
            onClick={() => setFilter('active')}
          >
            Actifs
          </button>
          <button 
            className={`filter-btn ${filter === 'ended' ? 'active' : ''}`}
            onClick={() => setFilter('ended')}
          >
            Terminés
          </button>
        </div>
        
        <div className="sorting">
          <span>Trier par :</span>
          <select 
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="sort-select"
          >
            <option value="newest">Plus récents</option>
            <option value="mostVotes">Plus populaires</option>
            <option value="endingSoon">Finissant bientôt</option>
          </select>
        </div>
      </div>

      {/* Liste des sondages */}
      <div className="community-polls">
        <h3>Sondages de la communauté</h3>
        
        {communityPolls.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">👥</div>
            <h3>Aucun sondage disponible</h3>
            <p>Soyez le premier à créer un sondage !</p>
            {!user && (
              <button 
                onClick={() => navigate('/login')}
                className="btn btn-primary"
              >
                Se connecter pour créer
              </button>
            )}
          </div>
        ) : (
          <div className="polls-grid">
            {communityPolls.map(poll => (
              <CommunityPollCard key={poll.id} poll={poll} />
            ))}
          </div>
        )}
      </div>

      {/* Appel à l'action */}
      {!user && (
        <div className="community-cta">
          <h3>Rejoignez la communauté !</h3>
          <p>Inscrivez-vous pour créer vos propres sondages et voter dans ceux des autres.</p>
          <div className="cta-buttons">
            <button 
              onClick={() => navigate('/register')}
              className="btn btn-primary"
            >
              S'inscrire gratuitement
            </button>
            <button 
              onClick={() => navigate('/login')}
              className="btn btn-secondary"
            >
              Se connecter
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Community;