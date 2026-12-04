import { createSelector } from '@ngrx/store';
import { categoryFeature } from './category.reducer';
import { selectAllCategories } from './category.reducer';

export const selectCategoryState = categoryFeature.selectCategoriesState;
export const selectCategories = createSelector(selectCategoryState, selectAllCategories);
export const selectCategoriesLoading = categoryFeature.selectLoading;
