import { useEffect, useState } from 'react';
import axios from 'axios';
const API_BASE = "http://localhost:5277/api";

export default function ProfilePage() {
    const [addresses, setAddresses] = useState([]);
    const [orders, setOrders] = useState([]);
    const [newAddr, setNewAddr] = useState("");

    const fetchAddr = async () => {
        const res = await axios.get(`${API_BASE}/Addresses`);
        setAddresses(res.data);
    }
    const fetchOrders = async () => {
        const res = await axios.get(`${API_BASE}/Orders`);
        setOrders(res.data);
    }
    const addAddress = async () => {
        await axios.post(`${API_BASE}/Addresses`, { detail: newAddr });
        fetchAddr();
        setNewAddr("");
    }
    const delAddr = async (id) => {
        await axios.delete(`${API_BASE}/Addresses/${id}`);
        fetchAddr();
    }
    useEffect(() => { fetchAddr(); fetchOrders(); }, []);
    return (
        <div className="container">
            <h2>My Profile</h2>
            <h3>My Addresses</h3>
            <div>
                <input value={newAddr} onChange={e => setNewAddr(e.target.value)} placeholder="New address" />
                <button onClick={addAddress}>Add</button>
            </div>
            {addresses.map(a => (
                <div key={a.addressId}>{a.detail} <button onClick={() => delAddr(a.addressId)}>Delete</button></div>
            ))}
            <h3>My Order History</h3>
            {orders.map(o => (
                <div key={o.orderId}>Order #{o.orderId} | Status: {o.status}</div>
            ))}
        </div>
    )
}
