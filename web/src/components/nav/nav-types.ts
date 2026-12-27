export type ProductNavItem = {
  id: string;
  label: string;
  href?: string;
  current?: boolean;
  disabled?: boolean;
  splitBefore?: boolean;
  onSelect?: () => void;
};
