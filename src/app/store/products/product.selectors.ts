import { createSelector } from '@ngrx/store';
import { productFeature } from './product.reducer';
import { selectAllProducts } from './product.reducer';

export const selectProductState = productFeature.selectProductsState;
export const selectProducts = createSelector(selectProductState, selectAllProducts);
export const selectProductsLoading = productFeature.selectLoading;
export const selectSelectedProductId = productFeature.selectSelectedProductId;
export const selectProductEntitiesMap = productFeature.selectEntities;

export const selectCurrentProduct = createSelector(
  selectProductEntitiesMap,
  selectSelectedProductId,
  (entities, id) => (id ? entities[id] ?? null : null)
);

export const selectFilteredProducts = createSelector(selectProductState, selectAllProducts, (state, products) => {
  let filtered = products.filter((p) => {
    if (state.categoryFilter && p.categoryId !== state.categoryFilter) return false;
    if (state.searchQuery) {
      const q = state.searchQuery.toLowerCase();
      if (!p.name.toLowerCase().includes(q) && !p.description?.toLowerCase().includes(q)) return false;
    }
    if (state.priceFilter.min !== null && p.price < state.priceFilter.min) return false;
    if (state.priceFilter.max !== null && p.price > state.priceFilter.max) return false;
    return true;
  });

  switch (state.sortBy) {
    case 'price-asc': filtered = [...filtered].sort((a, b) => a.price - b.price); break;
    case 'price-desc': filtered = [...filtered].sort((a, b) => b.price - a.price); break;
    case 'name-asc': filtered = [...filtered].sort((a, b) => a.name.localeCompare(b.name)); break;
  }
  return filtered;
});
