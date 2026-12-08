// ADDED: the page's FeaturedProducts uses `Product` with no import and no definition anywhere in the docs.
// It stands for the reader's own product type; these fields are the ones the catalog's ProductCard reads.
export interface Product {
  id: string;
  name: string;
  price: number;
  imageUrl: string;
}
