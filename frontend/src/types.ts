export interface MenuCategory {
  id: number;
  name: string;
  slug: string;
  description: string;
  items?: MenuItem[];
  createdAt: string;
  updatedAt: string;
}

export interface MenuItem {
  id: number;
  name: string;
  description: string | null;
  price: string; // Decimal comes as string from API
  image: string | null;
  isAvailable: boolean;
  categoryId: number;
  category?: MenuCategory;
  createdAt: string;
  updatedAt: string;
}

export interface cartItem {
  CartItem: MenuItem;
  quantity: number;
}
