import { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
const API_BASE = "http://localhost:5277/api";

export default function CheckoutPage() {
    const [addresses, setAddresses] = useState([]);
    const [selectedAddrId, setSelectedAddrId] = useState(null);
    const navigate = useNavigate();
    const fetchAddr = async () => {
        const res = await axios.get(`${API_BASE}/Addresses`);
        setAddresses(res.data);
    }
    const submitOrder = async () => {
        await axios.post(`${API_BASE}/Orders`, { addressId: selectedAddrId });
        alert("Order submitted!");
        navigate("/profile");
    }
    useEffect(() => { fetchAddr() }, [])
    return (
        <div className="container">
            <h2>Checkout</h2>
            <h3>Select Shipping Address</h3>
            {addresses.map(a => (
                <div key={a.addressId}>
                    <input type="radio" name="addr" value={a.addressId} onChange={() => setSelectedAddrId(a.addressId)} />
                    {a.detail}
                </div>
            ))}
            <button onClick={submitOrder} disabled={!selectedAddrId} className="btn-primary">Submit Order</button>
        </div>
    )
}
