type Props = {
  name: string;
  price: number;
  onAdd: () => void;
};

const ProductCard = ({ name, price, onAdd }: Props) => (
  <div style={{ border: '1px solid #ccc', padding: '10px', margin: '10px' }}>
    <h3>{name}</h3>
    <p>Giá: {price.toLocaleString()} ₫</p>
    <button onClick={onAdd}>Thêm vào giỏ hàng</button>
  </div>
);

export default ProductCard;