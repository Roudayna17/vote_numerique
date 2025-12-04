// utils/voteLogic.js
export const validateVote = (user, poll, optionIndex) => {
  const validations = [];
  
  // Vérifier si le sondage est actif
  const isActive = new Date(poll.endDate) > new Date();
  if (!isActive) {
    validations.push('Ce sondage est terminé');
  }

  // Vérifier si l'utilisateur a déjà voté
  const hasVoted = user?.votes?.includes(poll.id);
  if (hasVoted) {
    validations.push('Vous avez déjà voté à ce sondage');
  }

  // Vérifier l'option sélectionnée
  if (optionIndex < 0 || optionIndex >= poll.options.length) {
    validations.push('Option invalide');
  }

  return {
    isValid: validations.length === 0,
    errors: validations
  };
};

// Calculer les statistiques avancées
export const calculatePollStats = (poll) => {
  const totalVotes = poll.totalVotes || 0;
  const optionsWithStats = poll.options.map(option => ({
    ...option,
    percentage: totalVotes > 0 ? ((option.votes || 0) / totalVotes * 100).toFixed(1) : 0,
    isLeading: (option.votes || 0) === Math.max(...poll.options.map(o => o.votes || 0))
  }));

  return {
    ...poll,
    options: optionsWithStats,
    participationRate: poll.totalVotes || 0,
    averageVotesPerOption: totalVotes / poll.options.length,
    mostVotedOption: optionsWithStats.find(opt => opt.isLeading)?.text || 'Aucun'
  };
};