export type ShoeCategory = 'Sneakers' | 'Boots' | 'Sandals' | 'Formal';

export const shoeCategories: ShoeCategory[] = ['Sneakers', 'Boots', 'Sandals', 'Formal'];

export interface Shoe {
  id: number;
  name: string;
  price: number;
  category: ShoeCategory;
  available: boolean;
  sizes: number[];
  image: string;
}