export type ProductNavItem = {
  id: string;
  label: string;
  href?: string;
  current?: boolean;
  onSelect?: () => void;
};
