export interface ProductFilterCriteria {
  categoryId?: number | null;
  active?: boolean | null;
  searchKeyword?: string;     // Handled via client-side filtering
  minPrice?: number | null;   // Handled via client-side filtering
  maxPrice?: number | null;   // Handled via client-side filtering
  sortBy?: 'price-asc' | 'price-desc' | 'name-asc' | 'newest';
}