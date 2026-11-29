import { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
const API_BASE = "http://localhost:5277/api";

export default function CartPage() {
    const [cart, setCart] = useState([]);
    const fetchCart = async () => {
        const res = await axios.get(`${API_BASE}/CartItems`);
        setCart(res.data);
    }
    const updateQty = async (id, qty) => {
        await axios.put(`${API_BASE}/CartItems/${id}`, { quantity: qty });
        fetchCart();
    }
    const removeItem = async (id) => {
        await axios.delete(`${API_BASE}/CartItems/${id}`);
        fetchCart();
    }
    useEffect(() => { fetchCart() }, []);
    const total = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0)
    return (
        <div className="container">
            <h2>Shopping Cart</h2>
            {cart.map(item => (
                <div key={item.cartItemId}>
                    <p>{item.product.name} ${item.product.price} ×
                        <input type="number" value={item.quantity} onChange={(e) => updateQty(item.cartItemId, Number(e.target.value))} />
                    </p>
                    <button onClick={() => removeItem(item.cartItemId)}>Remove</button>
                </div>
            ))}
            <h3>Total: ${total.toFixed(2)}</h3>
            <Link to="/checkout"><button className="btn-primary">Go to Checkout</button></Link>
        </div>
    )
}
