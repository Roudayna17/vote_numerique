// utils/dataExport.js
export const exportPollsToJSON = (polls) => {
  const dataStr = JSON.stringify(polls, null, 2);
  const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
  
  const exportFileDefaultName = `sondages_${new Date().toISOString().split('T')[0]}.json`;
  
  const linkElement = document.createElement('a');
  linkElement.setAttribute('href', dataUri);
  linkElement.setAttribute('download', exportFileDefaultName);
  linkElement.click();
};

export const importPollsFromJSON = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const polls = JSON.parse(event.target.result);
        resolve(polls);
      } catch (error) {
        reject(new Error('Fichier JSON invalide'));
      }
    };
    reader.readAsText(file);
  });
};