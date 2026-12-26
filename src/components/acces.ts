const CLE = 'farfouillo.acces';
export const lireAcces = () => { try { return localStorage.getItem(CLE) === 'oui'; } catch { return false; } };
export const ouvrirAcces = () => { try { localStorage.setItem(CLE, 'oui'); return true; } catch { return false; } };
