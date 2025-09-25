import { themes } from '../styles/theme.js';

export const useTheme = (themeName = 'minimal') => {
  return themes[themeName] || themes.minimal;
};