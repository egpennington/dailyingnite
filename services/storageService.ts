import { StartupIdea } from '../types';
import { SEED_IDEAS } from '../constants';

const KEYS = {
  DAILY_DATE: 'daily_ignite_last_date',
  DAILY_IDEA: 'daily_ignite_current_idea',
  LIBRARY: 'daily_ignite_library',
  SEED_INDEX: 'daily_ignite_seed_index'
};

export const getDailyIdea = (): StartupIdea | null => {
  const storedDate = localStorage.getItem(KEYS.DAILY_DATE);
  const today = new Date().toDateString();

  if (storedDate === today) {
    const storedIdea = localStorage.getItem(KEYS.DAILY_IDEA);
    return storedIdea ? JSON.parse(storedIdea) : null;
  }
  return null;
};

export const setDailyIdea = (idea: StartupIdea) => {
  const today = new Date().toDateString();
  localStorage.setItem(KEYS.DAILY_DATE, today);
  localStorage.setItem(KEYS.DAILY_IDEA, JSON.stringify(idea));
};

export const getNextSeedIdea = (): StartupIdea => {
  const indexStr = localStorage.getItem(KEYS.SEED_INDEX);
  let index = indexStr ? parseInt(indexStr, 10) : 0;
  
  // Wrap around if we run out of seeds (or could switch to pure genai if key exists)
  if (index >= SEED_IDEAS.length) {
    index = 0;
  }

  const idea = SEED_IDEAS[index];
  localStorage.setItem(KEYS.SEED_INDEX, (index + 1).toString());
  return idea;
};

export const saveToLibrary = (idea: StartupIdea) => {
  const library = getLibrary();
  // Check if exists
  if (!library.find(i => i.id === idea.id)) {
    const ideaWithDate = { ...idea, savedAt: new Date().toISOString() };
    const updated = [ideaWithDate, ...library];
    localStorage.setItem(KEYS.LIBRARY, JSON.stringify(updated));
  }
};

export const removeFromLibrary = (id: string) => {
  const library = getLibrary();
  const updated = library.filter(i => i.id !== id);
  localStorage.setItem(KEYS.LIBRARY, JSON.stringify(updated));
};

export const getLibrary = (): StartupIdea[] => {
  const json = localStorage.getItem(KEYS.LIBRARY);
  return json ? JSON.parse(json) : [];
};

export const toggleFavorite = (id: string, isFav: boolean) => {
    // We mainly track favorites in the library, 
    // but if it's the daily idea, we update that storage too to reflect UI state immediately.
    
    // 1. Update Library
    const library = getLibrary();
    const inLibIndex = library.findIndex(i => i.id === id);
    if (inLibIndex >= 0) {
        library[inLibIndex].isFavorite = isFav;
        localStorage.setItem(KEYS.LIBRARY, JSON.stringify(library));
    } else if (isFav) {
        // If favoriting but not in library, add it? 
        // Typically saving and favoriting might be distinct, but often favoriting implies saving.
        // For this app, let's say Favorite -> adds to library marked as favorite.
        const daily = getDailyIdea();
        if (daily && daily.id === id) {
            saveToLibrary({ ...daily, isFavorite: true });
        }
    }

    // 2. Update Daily if it matches
    const daily = getDailyIdea();
    if (daily && daily.id === id) {
        daily.isFavorite = isFav;
        localStorage.setItem(KEYS.DAILY_IDEA, JSON.stringify(daily));
    }
};

export const isSaved = (id: string): boolean => {
    const library = getLibrary();
    return library.some(i => i.id === id);
}

export const isFavorite = (id: string): boolean => {
    const library = getLibrary();
    const item = library.find(i => i.id === id);
    return item ? !!item.isFavorite : false;
}
