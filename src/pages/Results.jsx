import React from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { usePoll } from '../context/PollContext';
import { useAuth } from '../context/AuthContext';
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
import { Bar, Doughnut } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

const Results = () => {
  const { pollId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { polls } = usePoll();
  const { user } = useAuth();

  const poll = polls.find(p => p.id === pollId);
  
  if (!poll) {
    return (
      <div className="page active">
        <h2>Sondage non trouvé</h2>
        <button onClick={() => navigate('/')} className="btn btn-primary">
          Retour à l'accueil
        </button>
      </div>
    );
  }

  const totalVotes = poll.totalVotes || 0;
  const isActive = new Date(poll.endDate) > new Date();
  const creator = poll.creatorName || 'Anonyme';

  const barData = {
    labels: poll.options.map(option => option.text),
    datasets: [
      {
        label: 'Nombre de votes',
        data: poll.options.map(option => option.votes || 0),
        backgroundColor: [
          '#6a11cb', '#2575fc', '#4cd964', '#ff9500', '#ff3b30',
          '#8e44ad', '#3498db', '#2ecc71', '#f39c12', '#e74c3c'
        ],
        borderColor: [
          '#6a11cb', '#2575fc', '#4cd964', '#ff9500', '#ff3b30',
          '#8e44ad', '#3498db', '#2ecc71', '#f39c12', '#e74c3c'
        ],
        borderWidth: 1,
      },
    ],
  };

  const doughnutData = {
    labels: poll.options.map(option => option.text),
    datasets: [
      {
        data: poll.options.map(option => option.votes || 0),
        backgroundColor: [
          '#6a11cb', '#2575fc', '#4cd964', '#ff9500', '#ff3b30',
          '#8e44ad', '#3498db', '#2ecc71', '#f39c12', '#e74c3c'
        ],
        borderWidth: 1,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
    },
  };

  return (
    <div className="page active">
      <h2>Résultats: {poll.title}</h2>
      
      <div className="poll-info">
        <p><strong>Créé par:</strong> {poll.anonymous ? 'Anonyme' : creator}</p>
        <p><strong>Statut:</strong> {isActive ? 'Actif' : 'Terminé'}</p>
        <p><strong>Total des votes:</strong> {totalVotes}</p>
      </div>

      {location.state?.message && (
        <div className="alert alert-success">
          {location.state.message}
          {location.state.votedOption && (
            <p>Vous avez voté pour: <strong>{location.state.votedOption}</strong></p>
          )}
        </div>
      )}

      <div className="results-container">
        <div className="results-list">
          <h3>Détails des votes</h3>
          {poll.options.map((option, index) => {
            const percentage = totalVotes > 0 
              ? Math.round((option.votes || 0) / totalVotes * 100) 
              : 0;
            
            return (
              <div key={index} className="result-item">
                <div className="result-label">
                  <span>{option.text}</span>
                  <span>{option.votes || 0} votes ({percentage}%)</span>
                </div>
                <div className="result-bar">
                  <div 
                    className="result-fill" 
                    style={{ width: `${percentage}%` }}
                  ></div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="charts-container">
          <div className="chart-wrapper">
            <h3>Répartition des votes</h3>
            <div className="chart-container">
              <Bar data={barData} options={chartOptions} />
            </div>
          </div>
          
          <div className="chart-wrapper">
            <h3>Pourcentages</h3>
            <div className="chart-container">
              <Doughnut data={doughnutData} options={chartOptions} />
            </div>
          </div>
        </div>
      </div>

      <div className="results-actions">
        {user?.id === poll.creatorId && (
          <button 
            onClick={() => navigate('/my-polls')}
            className="btn btn-secondary"
          >
            Gérer mes sondages
          </button>
        )}
        <button 
          onClick={() => navigate('/community')}
          className="btn btn-primary"
        >
          Voir d'autres sondages
        </button>
      </div>
    </div>
  );
};

export default Results;