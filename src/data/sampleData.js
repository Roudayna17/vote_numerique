export const samplePolls = [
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
    totalVotes: 35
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
    totalVotes: 30
  }
];