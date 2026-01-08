export interface DropdownProps {
  children?: React.ReactNode;
  items: string[];
  selected?: string;
  onSelect: (item: string) => void;
  isOpen?: boolean;
}
