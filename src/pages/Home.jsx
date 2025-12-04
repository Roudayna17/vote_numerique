import React from 'react'
import { usePoll } from '../context/PollContext'
import { useAuth } from '../context/AuthContext'
import PollCard from '../components/PollCard'
import { Link } from 'react-router-dom'

const Home = () => {
  const { polls } = usePoll()
  const { user, allUsers } = useAuth()

  // Obtenir les sondages de l'utilisateur connecté
  const myPolls = user ? polls.filter(poll => poll.creatorId === user.id) : []
  
  // Obtenir les sondages de la communauté (exclure les miens)
  const communityPolls = user 
    ? polls.filter(poll => poll.creatorId !== user.id)
    : polls
  
  // Sondages actifs de la communauté
  const activeCommunityPolls = communityPolls
    .filter(poll => new Date(poll.endDate) > new Date())
    .slice(0, 3)

  return (
    <div className="page active">
      {user ? (
        <>
          <div className="welcome-section">
            <h2>Bonjour, {user.name} ! 👋</h2>
            <p>Bienvenue dans la communauté VoteNum</p>
          </div>

          {/* Mes sondages */}
          <div className="section">
            <div className="section-header">
              <h3>Mes sondages</h3>
              <Link to="/my-polls" className="btn btn-secondary">
                Voir tout
              </Link>
            </div>
            <div className="polls-list">
              {myPolls.length === 0 ? (
                <div className="empty-state-small">
                  <p>Vous n'avez pas encore créé de sondage</p>
                  <Link to="/create" className="btn btn-primary">
                    Créer mon premier sondage
                  </Link>
                </div>
              ) : (
                myPolls.slice(0, 2).map(poll => (
                  <PollCard key={poll.id} poll={poll} showCreator={false} />
                ))
              )}
            </div>
          </div>

          {/* Sondages de la communauté */}
          <div className="section">
            <div className="section-header">
              <h3>Sondages de la communauté</h3>
              <Link to="/community" className="btn btn-secondary">
                Voir tout
              </Link>
            </div>
            <div className="polls-list">
              {activeCommunityPolls.length === 0 ? (
                <div className="empty-state-small">
                  <p>Aucun sondage actif dans la communauté</p>
                  <Link to="/create" className="btn btn-primary">
                    Créer un sondage
                  </Link>
                </div>
              ) : (
                activeCommunityPolls.map(poll => (
                  <PollCard key={poll.id} poll={poll} showCreator={true} />
                ))
              )}
            </div>
          </div>

          {/* Statistiques rapides */}
          <div className="quick-stats">
            <div className="stat-item">
              <h4>{myPolls.length}</h4>
              <p>Mes sondages</p>
            </div>
            <div className="stat-item">
              <h4>{communityPolls.length}</h4>
              <p>Sondages communautaires</p>
            </div>
            <div className="stat-item">
              <h4>{allUsers.length}</h4>
              <p>Membres inscrits</p>
            </div>
          </div>
        </>
      ) : (
        <div className="welcome-guest">
          <h2>Bienvenue sur VoteNum 🗳️</h2>
          <p>Plateforme de sondages communautaire</p>
          
          <div className="guest-features">
            <div className="feature">
              <h3>👥 Communauté</h3>
              <p>Participez aux sondages créés par d'autres utilisateurs</p>
            </div>
            <div className="feature">
              <h3>📊 Résultats en temps réel</h3>
              <p>Suivez les résultats instantanément</p>
            </div>
            <div className="feature">
              <h3>🔒 Option anonyme</h3>
              <p>Créez des sondages anonymes ou publics</p>
            </div>
          </div>
          
          <div className="guest-actions">
            <Link to="/login" className="btn btn-primary">
              Se connecter
            </Link>
            <Link to="/register" className="btn btn-secondary">
              S'inscrire
            </Link>
          </div>
        </div>
      )}
    </div>
  )
}

export default Home