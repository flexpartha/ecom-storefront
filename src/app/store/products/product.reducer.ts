import { createFeature, createReducer, on } from '@ngrx/store';
import { EntityState, EntityAdapter, createEntityAdapter } from '@ngrx/entity';
import { ProductResponse } from '../../models';
import * as ProductActions from './product.actions';

export interface ProductState extends EntityState<ProductResponse> {
  selectedProductId: number | null;
  loading: boolean;
  error: string | null;
  categoryFilter: number | null;
  searchQuery: string;
  priceFilter: { min: number | null; max: number | null };
  sortBy: string;
}

const adapter: EntityAdapter<ProductResponse> = createEntityAdapter<ProductResponse>();

const initialState: ProductState = adapter.getInitialState({
  selectedProductId: null,
  loading: false,
  error: null,
  categoryFilter: null,
  searchQuery: '',
  priceFilter: { min: null, max: null },
  sortBy: 'name-asc'
});

export const productFeature = createFeature({
  name: 'products',
  reducer: createReducer(
    initialState,
    on(ProductActions.loadProducts, (state) => ({ ...state, loading: true, error: null })),
    on(ProductActions.loadProductsSuccess, (state, { products }) => adapter.setAll(products, { ...state, loading: false })),
    on(ProductActions.loadProductsFailure, (state, { error }) => ({ ...state, loading: false, error })),
    on(ProductActions.loadProductById, (state) => ({ ...state, loading: true })),
    on(ProductActions.loadProductByIdSuccess, (state, { product }) =>
      adapter.upsertOne(product, { ...state, selectedProductId: product.id, loading: false })
    ),
    on(ProductActions.loadProductByIdFailure, (state, { error }) => ({ ...state, loading: false, error })),
    on(ProductActions.createProductSuccess, (state, { product }) => adapter.addOne(product, state)),
    on(ProductActions.updateProductSuccess, (state, { product }) => adapter.upsertOne(product, state)),
    on(ProductActions.deleteProductSuccess, (state, { id }) => adapter.removeOne(id, state)),
    on(ProductActions.setCategoryFilter, (state, { categoryId }) => ({ ...state, categoryFilter: categoryId })),
    on(ProductActions.setSearchQuery, (state, { query }) => ({ ...state, searchQuery: query })),
    on(ProductActions.setPriceFilter, (state, { min, max }) => ({ ...state, priceFilter: { min, max } })),
    on(ProductActions.setSortBy, (state, { sortBy }) => ({ ...state, sortBy }))
  )
});

export const { selectAll: selectAllProducts, selectEntities: selectProductEntities } = adapter.getSelectors();
