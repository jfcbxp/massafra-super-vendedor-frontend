import { render as renderWeb, screen, fireEvent, act, waitFor } from '@testing-library/react';

// Re-export @testing-library/react as @testing-library/react-native
// This works because react-native is aliased to react-native-web
export { renderWeb as render, screen, fireEvent, act, waitFor };
export const cleanup = () => {};
