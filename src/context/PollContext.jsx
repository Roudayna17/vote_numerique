import React, { createContext, useContext, useReducer, useEffect } from 'react';

const PollContext = createContext();

const initialState = {
  polls: [],
  userVotes: {}
};

const pollActions = {
  SET_POLLS: 'SET_POLLS',
  ADD_POLL: 'ADD_POLL',
  ADD_VOTE: 'ADD_VOTE',
  DELETE_POLL: 'DELETE_POLL',
  SET_USER_VOTES: 'SET_USER_VOTES'
};

const pollReducer = (state, action) => {
  switch (action.type) {
    case pollActions.SET_POLLS:
      return { ...state, polls: action.payload };
    
    case pollActions.ADD_POLL:
      return { ...state, polls: [...state.polls, action.payload] };
    
    case pollActions.ADD_VOTE:
      const { pollId, optionIndex, userId } = action.payload;
      const updatedPolls = state.polls.map(poll => {
        if (poll.id === pollId) {
          const updatedOptions = poll.options.map((option, index) => 
            index === optionIndex 
              ? { 
                  ...option, 
                  votes: (option.votes || 0) + 1
                }
              : option
          );
          return {
            ...poll,
            options: updatedOptions,
            totalVotes: (poll.totalVotes || 0) + 1
          };
        }
        return poll;
      });
      
      return {
        ...state,
        polls: updatedPolls,
        userVotes: { ...state.userVotes, [pollId]: true }
      };
    
    case pollActions.DELETE_POLL:
      return {
        ...state,
        polls: state.polls.filter(poll => poll.id !== action.payload)
      };
    
    case pollActions.SET_USER_VOTES:
      return { ...state, userVotes: action.payload };
    
    default:
      return state;
  }
};

const samplePolls = [
  {
    id: 'poll_1',
    title: 'Élection du délégué de classe',
    options: [
      { text: 'Alice Martin', votes: 12 },
      { text: 'Bruno Leroy', votes: 8 },
      { text: 'Camille Dubois', votes: 15 }
    ],
    anonymous: true,
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    endDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
    totalVotes: 35,
    creatorId: 'user_1',
    creatorName: 'Hadil Bargui'
  },
  {
    id: 'poll_2',
    title: 'Activité du week-end',
    options: [
      { text: 'Randonnée en montagne', votes: 7 },
      { text: 'Visite musée', votes: 5 },
      { text: 'Pique-nique au parc', votes: 10 },
      { text: 'Soirée jeux de société', votes: 8 }
    ],
    anonymous: false,
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    endDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),
    totalVotes: 30,
    creatorId: 'user_2',
    creatorName: 'Roudaina Lissir'
  }
];

export const PollProvider = ({ children }) => {
  const [state, dispatch] = useReducer(pollReducer, initialState);

  useEffect(() => {
    const savedPolls = localStorage.getItem('community_polls');
    const savedUserVotes = localStorage.getItem('user_votes');
    
    if (savedPolls) {
      dispatch({ type: pollActions.SET_POLLS, payload: JSON.parse(savedPolls) });
    } else {
      dispatch({ type: pollActions.SET_POLLS, payload: samplePolls });
    }
    
    if (savedUserVotes) {
      dispatch({ type: pollActions.SET_USER_VOTES, payload: JSON.parse(savedUserVotes) });
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('community_polls', JSON.stringify(state.polls));
  }, [state.polls]);

  useEffect(() => {
    localStorage.setItem('user_votes', JSON.stringify(state.userVotes));
  }, [state.userVotes]);

  const addPoll = (poll) => {
    dispatch({ type: pollActions.ADD_POLL, payload: poll });
    return poll;
  };

  const addVote = (pollId, optionIndex, userId) => {
    dispatch({ 
      type: pollActions.ADD_VOTE, 
      payload: { pollId, optionIndex, userId } 
    });
  };

  const deletePoll = (pollId) => {
    dispatch({ type: pollActions.DELETE_POLL, payload: pollId });
  };

  const getPollsByUser = (userId) => {
    return state.polls.filter(poll => poll.creatorId === userId);
  };

  const value = {
    polls: state.polls,
    userVotes: state.userVotes,
    addPoll,
    addVote,
    deletePoll,
    getPollsByUser
  };

  return (
    <PollContext.Provider value={value}>
      {children}
    </PollContext.Provider>
  );
};

export const usePoll = () => {
  const context = useContext(PollContext);
  if (!context) {
    throw new Error('usePoll must be used within a PollProvider');
  }
  return context;
};