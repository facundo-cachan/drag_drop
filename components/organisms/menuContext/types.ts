export interface MenuContextProps {
  children?: React.ReactNode;
  left: number;
  top: number;
  items: string[];
  onSelect: (item: string) => void;
}