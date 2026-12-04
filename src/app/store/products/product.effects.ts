import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { map, mergeMap, catchError } from 'rxjs/operators';
import { ProductService } from '../../services';
import * as ProductActions from './product.actions';

@Injectable()
export class ProductEffects {
  private actions$ = inject(Actions);
  private productService = inject(ProductService);

  load$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ProductActions.loadProducts),
      mergeMap(({ categoryId, active }) =>
        this.productService.getAllProducts(categoryId, active).pipe(
          map((products) => ProductActions.loadProductsSuccess({ products })),
          catchError((err) => of(ProductActions.loadProductsFailure({ error: err.message })))
        )
      )
    )
  );

  loadById$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ProductActions.loadProductById),
      mergeMap(({ id }) =>
        this.productService.getProductById(id).pipe(
          map((product) => ProductActions.loadProductByIdSuccess({ product })),
          catchError((err) => of(ProductActions.loadProductByIdFailure({ error: err.error?.message || err.message })))
        )
      )
    )
  );

  create$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ProductActions.createProduct),
      mergeMap(({ request }) =>
        this.productService.createProduct(request).pipe(
          map((product) => ProductActions.createProductSuccess({ product })),
          catchError((err) => of(ProductActions.createProductFailure({ error: err.error?.message || err.message })))
        )
      )
    )
  );

  update$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ProductActions.updateProduct),
      mergeMap(({ id, request }) =>
        this.productService.updateProduct(id, request).pipe(
          map((product) => ProductActions.updateProductSuccess({ product })),
          catchError((err) => of(ProductActions.updateProductFailure({ error: err.error?.message || err.message })))
        )
      )
    )
  );

  delete$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ProductActions.deleteProduct),
      mergeMap(({ id }) =>
        this.productService.deleteProduct(id).pipe(
          map(() => ProductActions.deleteProductSuccess({ id })),
          catchError((err) => of(ProductActions.deleteProductFailure({ error: err.error?.message || err.message })))
        )
      )
    )
  );
}
