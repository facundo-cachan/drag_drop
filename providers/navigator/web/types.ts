import { ReactNode } from "react";

export type NavigatorProviderProps = {
  children: ReactNode | ReactNode[];
};

export type NavigatorContextType = {
  navigate: (path: string) => void;
  goBack: () => void;
  replace: (path: string) => void;
  reload: () => void;
};
