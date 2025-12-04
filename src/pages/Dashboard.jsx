import React from 'react';
import { usePoll } from '../context/PollContext';
import { useAuth } from '../context/AuthContext';
import { Bar, Pie } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
} from 'chart.js';
import { Link } from 'react-router-dom';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

const Dashboard = () => {
  const { polls } = usePoll();
  const { user, allUsers } = useAuth();

  if (!user) {
    return (
      <div className="page active">
        <h2>Tableau de bord</h2>
        <div className="empty-state">
          <div className="empty-icon">🔒</div>
          <h3>Connexion requise</h3>
          <p>Connectez-vous pour accéder à votre tableau de bord.</p>
          <Link to="/login" className="btn btn-primary">
            Se connecter
          </Link>
        </div>
      </div>
    );
  }

  const myPolls = polls.filter(poll => poll.creatorId === user.id);
  const communityPolls = polls.filter(poll => poll.creatorId !== user.id);
  const activePolls = polls.filter(p => new Date(p.endDate) > new Date());

  const stats = {
    totalPolls: myPolls.length,
    activePolls: myPolls.filter(p => new Date(p.endDate) > new Date()).length,
    totalVotes: polls.reduce((sum, poll) => sum + (poll.totalVotes || 0), 0),
    myVotes: polls.filter(poll => 
      poll.voters && poll.voters.includes(user.id)
    ).length,
    communityPolls: communityPolls.length,
    activeCommunityPolls: communityPolls.filter(p => new Date(p.endDate) > new Date()).length
  };

  // Données pour les graphiques
  const participationData = {
    labels: myPolls.slice(0, 5).map(p => 
      p.title.length > 15 ? p.title.substring(0, 15) + '...' : p.title
    ),
    datasets: [
      {
        label: 'Votes reçus',
        data: myPolls.slice(0, 5).map(p => p.totalVotes || 0),
        backgroundColor: 'rgba(106, 17, 203, 0.6)',
      }
    ]
  };

  const pollStatusData = {
    labels: ['Actifs', 'Terminés'],
    datasets: [
      {
        data: [
          myPolls.filter(p => new Date(p.endDate) > new Date()).length,
          myPolls.filter(p => new Date(p.endDate) <= new Date()).length
        ],
        backgroundColor: [
          'rgba(76, 217, 100, 0.6)',
          'rgba(255, 59, 48, 0.6)'
        ],
      }
    ]
  };

  const barOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
    },
  };

  const pieOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
    },
  };

  return (
    <div className="page active dashboard">
      <h2>Tableau de bord</h2>
      <p className="dashboard-subtitle">Bienvenue, {user.name} ! Voici vos statistiques.</p>
      
      <div className="stats-grid">
        <div className="stat-card">
          <h3>Mes sondages</h3>
          <p className="stat-number">{stats.totalPolls}</p>
          <p className="stat-label">{stats.activePolls} actifs</p>
        </div>
        <div className="stat-card">
          <h3>Votes reçus</h3>
          <p className="stat-number">{stats.totalVotes}</p>
          <p className="stat-label">sur tous les sondages</p>
        </div>
        <div className="stat-card">
          <h3>Mes votes</h3>
          <p className="stat-number">{stats.myVotes}</p>
          <p className="stat-label">participation</p>
        </div>
        <div className="stat-card">
          <h3>Communauté</h3>
          <p className="stat-number">{stats.communityPolls}</p>
          <p className="stat-label">{stats.activeCommunityPolls} actifs</p>
        </div>
      </div>

      <div className="charts-grid">
        <div className="chart-card">
          <h4>Top 5 de mes sondages</h4>
          <div className="chart-container">
            <Bar data={participationData} options={barOptions} />
          </div>
        </div>
        
        <div className="chart-card">
          <h4>Statut de mes sondages</h4>
          <div className="chart-container">
            <Pie data={pollStatusData} options={pieOptions} />
          </div>
        </div>
      </div>

      <div className="dashboard-actions">
        <Link to="/create" className="btn btn-primary">
          Créer un nouveau sondage
        </Link>
        <Link to="/community" className="btn btn-secondary">
          Voir la communauté
        </Link>
        <Link to="/my-polls" className="btn btn-secondary">
          Gérer mes sondages
        </Link>
      </div>

      <div className="recent-activity">
        <h3>Activité récente</h3>
        <div className="activity-list">
          {myPolls.length === 0 ? (
            <p className="no-activity">Vous n'avez pas encore créé de sondage.</p>
          ) : (
            <table className="activity-table">
              <thead>
                <tr>
                  <th>Titre</th>
                  <th>Statut</th>
                  <th>Votes</th>
                  <th>Date de fin</th>
                </tr>
              </thead>
              <tbody>
                {myPolls.slice(0, 5).map(poll => {
                  const isActive = new Date(poll.endDate) > new Date();
                  const endDate = new Date(poll.endDate).toLocaleDateString('fr-FR');
                  
                  return (
                    <tr key={poll.id}>
                      <td>{poll.title}</td>
                      <td>
                        <span className={`status-badge ${isActive ? 'active' : 'ended'}`}>
                          {isActive ? 'Actif' : 'Terminé'}
                        </span>
                      </td>
                      <td>{poll.totalVotes || 0}</td>
                      <td>{endDate}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;