import React from 'react'
import { usePoll } from '../context/PollContext'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'

const PollCard = ({ poll, showCreator = true }) => {
  const { userVotes } = usePoll()
  const { getUserById, user } = useAuth()
  const navigate = useNavigate()

  const getDaysRemaining = (endDate) => {
    const now = new Date()
    const end = new Date(endDate)
    const diffTime = end - now
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    return diffDays > 0 ? diffDays : 0
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  const daysRemaining = getDaysRemaining(poll.endDate)
  const hasVoted = userVotes[poll.id]
  const isActive = daysRemaining > 0
  const creator = getUserById(poll.creatorId)
  const isOwner = user?.id === poll.creatorId

  const handleVoteClick = () => {
    if (!user) {
      navigate('/login')
      return
    }
    navigate(`/vote/${poll.id}`)
  }

  const handleViewResults = () => {
    navigate(`/results/${poll.id}`)
  }

  return (
    <div className="card">
      {showCreator && creator && (
        <div className="poll-creator-info">
          <div className="creator-avatar-small">
            {creator.name?.charAt(0) || '?'}
          </div>
          <div className="creator-details">
            <span className="creator-name">{creator.name}</span>
            {isOwner && <span className="owner-badge">Votre sondage</span>}
          </div>
        </div>
      )}
      
      <div className="poll-title">{poll.title}</div>
      <div className="poll-info">
        <span>Créé le: {formatDate(poll.createdAt)}</span>
        <span>{daysRemaining} jour(s) restant(s)</span>
      </div>
      <div className="poll-info">
        <span>Options: {poll.options.length}</span>
        <span>Votes: {poll.totalVotes || 0}</span>
        <span>{poll.anonymous ? 'Anonyme' : 'Public'}</span>
      </div>
      <div className="poll-actions">
        <button 
          className={`btn ${hasVoted ? 'btn-secondary' : 'btn-primary'}`}
          onClick={handleVoteClick}
          disabled={hasVoted || !isActive}
        >
          {hasVoted ? 'Déjà voté' : isActive ? 'Participer' : 'Terminé'}
        </button>
        <button 
          className="btn btn-secondary"
          onClick={handleViewResults}
        >
          Voir les résultats
        </button>
      </div>
    </div>
  )
}

export default PollCard