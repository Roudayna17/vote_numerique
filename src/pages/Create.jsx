import React, { useState } from 'react';
import { usePoll } from '../context/PollContext';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../hooks/useNotification';
import { useNavigate } from 'react-router-dom';

const Create = () => {
  const { addPoll } = usePoll();
  const { user } = useAuth();
  const { addNotification } = useNotification();
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    title: '',
    duration: '',
    anonymous: false,
    options: ['', '']
  });

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleOptionChange = (index, value) => {
    const newOptions = [...formData.options];
    newOptions[index] = value;
    setFormData(prev => ({ ...prev, options: newOptions }));
  };

  const addOption = () => {
    setFormData(prev => ({
      ...prev,
      options: [...prev.options, '']
    }));
  };

  const removeOption = (index) => {
    if (formData.options.length > 2) {
      const newOptions = formData.options.filter((_, i) => i !== index);
      setFormData(prev => ({ ...prev, options: newOptions }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!user) {
      addNotification('Veuillez vous connecter pour créer un sondage', 'error');
      navigate('/login');
      return;
    }
    
    // Validation
    if (!formData.title.trim()) {
      addNotification('Veuillez entrer un titre pour le sondage.', 'error');
      return;
    }

    if (!formData.duration) {
      addNotification('Veuillez sélectionner une durée.', 'error');
      return;
    }

    const validOptions = formData.options.filter(option => option.trim() !== '');
    if (validOptions.length < 2) {
      addNotification('Veuillez ajouter au moins deux options de vote.', 'error');
      return;
    }

    // Créer le sondage
    const poll = {
      id: 'poll_' + Date.now(),
      title: formData.title.trim(),
      options: validOptions.map(text => ({ text, votes: 0 })),
      anonymous: formData.anonymous,
      createdAt: new Date().toISOString(),
      endDate: new Date(Date.now() + parseInt(formData.duration) * 24 * 60 * 60 * 1000).toISOString(),
      totalVotes: 0,
      creatorId: user.id,
      creatorName: user.name
    };

    addPoll(poll);
    
    // Réinitialiser le formulaire
    setFormData({
      title: '',
      duration: '',
      anonymous: false,
      options: ['', '']
    });

    addNotification('Sondage créé avec succès!', 'success');
    navigate('/my-polls');
  };

  if (!user) {
    return (
      <div className="page active">
        <h2>Créer un sondage</h2>
        <div className="empty-state">
          <div className="empty-icon">🔒</div>
          <h3>Connexion requise</h3>
          <p>Vous devez être connecté pour créer un sondage.</p>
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

  return (
    <div className="page active">
      <h2>Créer un nouveau sondage</h2>
      <form onSubmit={handleSubmit} className="poll-form">
        <div className="form-group">
          <label htmlFor="poll-title">Titre du sondage</label>
          <input
            type="text"
            id="poll-title"
            name="title"
            value={formData.title}
            onChange={handleInputChange}
            placeholder="Ex: Élection du délégué de classe"
            required
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="poll-duration">Durée du sondage</label>
          <select
            id="poll-duration"
            name="duration"
            value={formData.duration}
            onChange={handleInputChange}
            required
          >
            <option value="">Sélectionnez une durée</option>
            <option value="1">1 jour</option>
            <option value="3">3 jours</option>
            <option value="7">1 semaine</option>
            <option value="30">1 mois</option>
          </select>
        </div>
        
        <div className="form-group">
          <label>Options de vote</label>
          {formData.options.map((option, index) => (
            <div key={index} className="option-input">
              <input
                type="text"
                value={option}
                onChange={(e) => handleOptionChange(index, e.target.value)}
                placeholder={`Option ${index + 1}`}
                required
              />
              <button
                type="button"
                className="btn btn-secondary remove-option"
                onClick={() => removeOption(index)}
                disabled={formData.options.length <= 2}
              >
                -
              </button>
            </div>
          ))}
          <button type="button" onClick={addOption} className="btn btn-secondary">
            + Ajouter une option
          </button>
        </div>
        
        <div className="form-group">
          <label className="checkbox-label">
            <input
              type="checkbox"
              name="anonymous"
              checked={formData.anonymous}
              onChange={handleInputChange}
            />
            Sondage anonyme (votre nom ne sera pas affiché)
          </label>
        </div>
        
        <button type="submit" className="btn btn-primary">
          Créer le sondage
        </button>
      </form>
    </div>
  );
};

export default Create;