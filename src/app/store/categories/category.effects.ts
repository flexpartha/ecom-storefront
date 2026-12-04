import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { map, mergeMap, catchError } from 'rxjs/operators';
import { CategoryService } from '../../services';
import * as CategoryActions from './category.actions';

@Injectable()
export class CategoryEffects {
  private actions$ = inject(Actions);
  private categoryService = inject(CategoryService);

  load$ = createEffect(() =>
    this.actions$.pipe(
      ofType(CategoryActions.loadCategories),
      mergeMap(() =>
        this.categoryService.getAllCategories().pipe(
          map((categories) => CategoryActions.loadCategoriesSuccess({ categories })),
          catchError((err) => of(CategoryActions.loadCategoriesFailure({ error: err.message })))
        )
      )
    )
  );

  create$ = createEffect(() =>
    this.actions$.pipe(
      ofType(CategoryActions.createCategory),
      mergeMap(({ request }) =>
        this.categoryService.createCategory(request).pipe(
          map((category) => CategoryActions.createCategorySuccess({ category })),
          catchError((err) => of(CategoryActions.createCategoryFailure({ error: err.error?.message || err.message })))
        )
      )
    )
  );

  update$ = createEffect(() =>
    this.actions$.pipe(
      ofType(CategoryActions.updateCategory),
      mergeMap(({ id, request }) =>
        this.categoryService.updateCategory(id, request).pipe(
          map((category) => CategoryActions.updateCategorySuccess({ category })),
          catchError((err) => of(CategoryActions.updateCategoryFailure({ error: err.error?.message || err.message })))
        )
      )
    )
  );

  delete$ = createEffect(() =>
    this.actions$.pipe(
      ofType(CategoryActions.deleteCategory),
      mergeMap(({ id }) =>
        this.categoryService.deleteCategory(id).pipe(
          map(() => CategoryActions.deleteCategorySuccess({ id })),
          catchError((err) => of(CategoryActions.deleteCategoryFailure({ error: err.error?.message || err.message })))
        )
      )
    )
  );
}
