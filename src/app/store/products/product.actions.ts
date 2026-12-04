import { createAction, props } from '@ngrx/store';
import { ProductResponse, ProductRequest } from '../../models';

export const loadProducts = createAction('[Products] Load', props<{ categoryId?: number; active?: boolean }>());
export const loadProductsSuccess = createAction('[Products] Load Success', props<{ products: ProductResponse[] }>());
export const loadProductsFailure = createAction('[Products] Load Failure', props<{ error: string }>());

export const loadProductById = createAction('[Products] Load By Id', props<{ id: number }>());
export const loadProductByIdSuccess = createAction('[Products] Load By Id Success', props<{ product: ProductResponse }>());
export const loadProductByIdFailure = createAction('[Products] Load By Id Failure', props<{ error: string }>());

export const createProduct = createAction('[Products] Create', props<{ request: ProductRequest }>());
export const createProductSuccess = createAction('[Products] Create Success', props<{ product: ProductResponse }>());
export const createProductFailure = createAction('[Products] Create Failure', props<{ error: string }>());

export const updateProduct = createAction('[Products] Update', props<{ id: number; request: ProductRequest }>());
export const updateProductSuccess = createAction('[Products] Update Success', props<{ product: ProductResponse }>());
export const updateProductFailure = createAction('[Products] Update Failure', props<{ error: string }>());

export const deleteProduct = createAction('[Products] Delete', props<{ id: number }>());
export const deleteProductSuccess = createAction('[Products] Delete Success', props<{ id: number }>());
export const deleteProductFailure = createAction('[Products] Delete Failure', props<{ error: string }>());

export const setCategoryFilter = createAction('[Products] Set Category Filter', props<{ categoryId: number | null }>());
export const setSearchQuery = createAction('[Products] Set Search Query', props<{ query: string }>());
export const setPriceFilter = createAction('[Products] Set Price Filter', props<{ min: number | null; max: number | null }>());
export const setSortBy = createAction('[Products] Set Sort By', props<{ sortBy: string }>());
