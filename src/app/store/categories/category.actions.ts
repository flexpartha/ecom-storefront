import { createAction, props } from '@ngrx/store';
import { CategoryResponse, CategoryRequest } from '../../models';

export const loadCategories = createAction('[Categories] Load');
export const loadCategoriesSuccess = createAction('[Categories] Load Success', props<{ categories: CategoryResponse[] }>());
export const loadCategoriesFailure = createAction('[Categories] Load Failure', props<{ error: string }>());

export const createCategory = createAction('[Categories] Create', props<{ request: CategoryRequest }>());
export const createCategorySuccess = createAction('[Categories] Create Success', props<{ category: CategoryResponse }>());
export const createCategoryFailure = createAction('[Categories] Create Failure', props<{ error: string }>());

export const updateCategory = createAction('[Categories] Update', props<{ id: number; request: CategoryRequest }>());
export const updateCategorySuccess = createAction('[Categories] Update Success', props<{ category: CategoryResponse }>());
export const updateCategoryFailure = createAction('[Categories] Update Failure', props<{ error: string }>());

export const deleteCategory = createAction('[Categories] Delete', props<{ id: number }>());
export const deleteCategorySuccess = createAction('[Categories] Delete Success', props<{ id: number }>());
export const deleteCategoryFailure = createAction('[Categories] Delete Failure', props<{ error: string }>());
