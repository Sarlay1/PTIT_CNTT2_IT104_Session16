import ProductCart from './ProductCart';
import { products } from './product';

type Props = {
  onAddToCart: (productName: string, price: number) => void;
};

const ProductList = ({ onAddToCart }: Props) => (
  <div style={{ display: 'flex', flexWrap: 'wrap' }}>
    {products.map((p) => (
      <ProductCart
        key={p.id}
        name={p.name}
        price={p.price}
        onAdd={() => onAddToCart(p.name, p.price)}
      />
    ))}
  </div>
);

export default ProductList;