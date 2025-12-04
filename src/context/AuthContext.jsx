import React, { createContext, useState, useEffect, useContext } from 'react';

// Créer le contexte UNE SEULE FOIS
const AuthContext = createContext();

// Créer le provider
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  const [allUsers, setAllUsers] = useState([]);

  // Données d'exemple d'utilisateurs
  const sampleUsers = [
    {
      id: 'user_1',
      name: 'Hadil Bargui',
      email: 'hadil@example.com',
      password: '123456',
      createdAt: new Date().toISOString(),
      pollsCreated: ['poll_1'],
      pollsVoted: ['poll_2'],
      totalVotes: 1
    },
    {
      id: 'user_2',
      name: 'Roudaina Lissir',
      email: 'roudaina@example.com',
      password: '123456',
      createdAt: new Date().toISOString(),
      pollsCreated: ['poll_2'],
      pollsVoted: ['poll_1'],
      totalVotes: 1
    }
  ];

  useEffect(() => {
    const savedUser = localStorage.getItem('voteapp_current_user');
    const savedUsers = localStorage.getItem('voteapp_all_users');
    
    if (savedUser) {
      try {
        const parsedUser = JSON.parse(savedUser);
        setUser(parsedUser);
        setIsAuthenticated(true);
      } catch (error) {
        console.error('Erreur:', error);
      }
    }
    
    if (savedUsers) {
      setAllUsers(JSON.parse(savedUsers));
    } else {
      setAllUsers(sampleUsers);
      localStorage.setItem('voteapp_all_users', JSON.stringify(sampleUsers));
    }
    
    setLoading(false);
  }, []);

  useEffect(() => {
    if (allUsers.length > 0) {
      localStorage.setItem('voteapp_all_users', JSON.stringify(allUsers));
    }
  }, [allUsers]);

  const login = (email, password) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const foundUser = allUsers.find(u => 
          u.email === email && u.password === password
        );
        
        if (foundUser) {
          const { password, ...userWithoutPassword } = foundUser;
          setUser(userWithoutPassword);
          setIsAuthenticated(true);
          localStorage.setItem('voteapp_current_user', JSON.stringify(userWithoutPassword));
          resolve(userWithoutPassword);
        } else {
          reject(new Error('Email ou mot de passe incorrect'));
        }
      }, 500);
    });
  };

  const register = (name, email, password) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (allUsers.some(u => u.email === email)) {
          reject(new Error('Cet email est déjà utilisé'));
          return;
        }
        
        const newUser = {
          id: `user_${Date.now()}`,
          name,
          email,
          password,
          createdAt: new Date().toISOString(),
          pollsCreated: [],
          pollsVoted: [],
          totalVotes: 0
        };
        
        const updatedUsers = [...allUsers, newUser];
        setAllUsers(updatedUsers);
        
        const { password: _, ...userWithoutPassword } = newUser;
        setUser(userWithoutPassword);
        setIsAuthenticated(true);
        localStorage.setItem('voteapp_current_user', JSON.stringify(userWithoutPassword));
        
        resolve(userWithoutPassword);
      }, 500);
    });
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('voteapp_current_user');
  };

  const updateUserStats = (userId, updates) => {
    const updatedUsers = allUsers.map(u => 
      u.id === userId ? { ...u, ...updates } : u
    );
    setAllUsers(updatedUsers);
  };

  const getUserById = (userId) => {
    const user = allUsers.find(u => u.id === userId);
    if (user) {
      const { password, ...userWithoutPassword } = user;
      return userWithoutPassword;
    }
    return null;
  };

  const value = {
    user,
    isAuthenticated,
    loading,
    allUsers: allUsers.map(u => {
      const { password, ...userWithoutPassword } = u;
      return userWithoutPassword;
    }),
    login,
    register,
    logout,
    updateUserStats,
    getUserById
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

// Créer le hook
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

// Exporter le contexte (optionnel, si besoin dans d'autres fichiers)
export { AuthContext };