import { createContext, useContext } from 'react';

export const PageReadyContext = createContext(true);

export function usePageReady() {
  return useContext(PageReadyContext);
}
