import { ProductResponse } from '../../models';

type ProductImageSource = Pick<ProductResponse, 'sku' | 'categoryName'>;

const CATEGORY_IMAGE_URLS: Record<string, string> = {
  electronics: 'https://images.unsplash.com/photo-1498049794561-7780e7231661',
  kitchen: 'https://images.unsplash.com/photo-1556911220-bff31c812dba',
  books: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66',
  clothing: 'https://images.unsplash.com/photo-1445205170230-053b83016050',
};

export function getProductImageUrl(
  product: ProductImageSource,
  size = 400,
): string {
  const category = product.categoryName.toLowerCase();
  const categoryKey = Object.keys(CATEGORY_IMAGE_URLS).find((key) =>
    category.includes(key),
  );

  if (categoryKey) {
    return `${CATEGORY_IMAGE_URLS[categoryKey]}?auto=format&fit=crop&w=${size}&h=${size}&q=85`;
  }

  return `https://picsum.photos/seed/${product.sku}/${size}/${size}`;
}
