export type ProductNavItem = {
  id: string;
  label: string;
  href?: string;
  current?: boolean;
  disabled?: boolean;
  splitBefore?: boolean;
  onSelect?: () => void;
};

export type ProductMove = {
  label: string;
  href?: string;
  disabled?: boolean;
  onSelect?: () => void;
};

export type ProductMenu = {
  label: string;
  items: ProductNavItem[];
  caption?: string;
  back?: ProductMove;
  forward?: ProductMove;
};
