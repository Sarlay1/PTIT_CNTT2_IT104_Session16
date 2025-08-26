type CartItem = {
  name: string;
  price: number;
  quantity: number;
};

type Props = {
  items: CartItem[];
};

const Cart = ({ items }: Props) => {
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <aside style={{ padding: '10px', border: '1px solid black', marginTop: '20px' }}>
      <h3> Giỏ hàng</h3>
      {items.map((item, index) => (
        <p key={index}>
          {item.name} – Số lượng: {item.quantity}
        </p>
      ))}
      <p><strong>Tổng tiền:</strong> {total.toLocaleString()} ₫</p>
    </aside>
  );
};

export default Cart;