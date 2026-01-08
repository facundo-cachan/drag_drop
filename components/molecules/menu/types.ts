export interface ItemProps {
  id: string;
  name: string;
  description: string;
  image?: string;
  url: string;
  label?: string;
  items?: Array<ItemProps>;
}

export interface MenuProps extends React.HTMLAttributes<HTMLMediaElement> {
  id: string;
  dir?: "row" | "col";
  className?: string;
  items?: Array<ItemProps>;
}
