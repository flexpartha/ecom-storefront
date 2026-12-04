import { createFeature, createReducer, on } from '@ngrx/store';
import { EntityState, EntityAdapter, createEntityAdapter } from '@ngrx/entity';
import { CategoryResponse } from '../../models';
import * as CategoryActions from './category.actions';

export interface CategoryState extends EntityState<CategoryResponse> {
  loading: boolean;
  error: string | null;
}

const adapter: EntityAdapter<CategoryResponse> = createEntityAdapter<CategoryResponse>();

const initialState: CategoryState = adapter.getInitialState({ loading: false, error: null });

export const categoryFeature = createFeature({
  name: 'categories',
  reducer: createReducer(
    initialState,
    on(CategoryActions.loadCategories, (state) => ({ ...state, loading: true, error: null })),
    on(CategoryActions.loadCategoriesSuccess, (state, { categories }) => adapter.setAll(categories, { ...state, loading: false })),
    on(CategoryActions.loadCategoriesFailure, (state, { error }) => ({ ...state, loading: false, error })),
    on(CategoryActions.createCategorySuccess, (state, { category }) => adapter.addOne(category, state)),
    on(CategoryActions.updateCategorySuccess, (state, { category }) => adapter.upsertOne(category, state)),
    on(CategoryActions.deleteCategorySuccess, (state, { id }) => adapter.removeOne(id, state))
  )
});

export const { selectAll: selectAllCategories, selectEntities: selectCategoryEntities } = adapter.getSelectors();
