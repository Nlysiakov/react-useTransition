import { memo } from "react";
import type { Product } from "./types";

type Props = {
  products: Product[]
}

const ProductList=memo(function ProductList({ products }: Props) {
  return (
    <ul>
      {products.map((product) => (
        <li key={product.id}>{product.name}</li>
      ))}
    </ul>
  );
})
export default ProductList
