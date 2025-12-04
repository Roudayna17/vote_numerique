import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useNotification } from '../hooks/useNotification';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);
  
  const navigate = useNavigate();
  const { login } = useAuth();
  const { addNotification } = useNotification();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await login(formData.email, formData.password);
      addNotification('Connexion réussie !', 'success');
      navigate('/');
    } catch (error) {
      addNotification(error.message || 'Email ou mot de passe incorrect', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page active auth-page">
      <div className="auth-container">
        <h2>Connexion</h2>
        
        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="votre@email.com"
              required
              disabled={loading}
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="password">Mot de passe</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Votre mot de passe"
              required
              disabled={loading}
            />
          </div>
          
          <button 
            type="submit" 
            className="btn btn-primary"
            disabled={loading}
          >
            {loading ? 'Connexion...' : 'Se connecter'}
          </button>
        </form>
        
        <div className="auth-links">
          <p>
            Pas de compte ? <Link to="/register">Inscrivez-vous</Link>
          </p>
          <p>
            <Link to="/">Retour à l'accueil</Link>
          </p>
        </div>

        {/* Comptes de test */}
        <div className="test-accounts">
          <h4>Comptes de test :</h4>
          <div className="account-list">
            <div className="account">
              <strong>Hadil Bargui</strong>
              <p>Email: hadil@example.com</p>
              <p>Mot de passe: 123456</p>
            </div>
            <div className="account">
              <strong>Roudaina Lissir</strong>
              <p>Email: roudaina@example.com</p>
              <p>Mot de passe: 123456</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;