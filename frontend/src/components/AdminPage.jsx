import { useEffect, useState } from 'react';
import axios from 'axios';
const API_BASE = "http://localhost:5277/api";

export default function AdminPage() {
    const [orders, setOrders] = useState([]);
    const [users, setUsers] = useState([]);
    const [statusList] = useState(["Pending Payment", "Preparing", "Out for Delivery", "Delivered"]);

    const fetchOrders = async () => {
        const res = await axios.get(`${API_BASE}/Orders/admin`);
        setOrders(res.data);
    }
    const fetchUsers = async () => {
        const res = await axios.get(`${API_BASE}/Users`);
        setUsers(res.data);
    }
    const changeStatus = async (orderId, newStatus) => {
        await axios.put(`${API_BASE}/Orders/${orderId}/status`, { status: newStatus });
        fetchOrders();
    }
    useEffect(() => { fetchOrders(); fetchUsers() }, [])
    return (
        <div className="container">
            <h2>Admin Dashboard</h2>
            <h3>All Orders (Change Status)</h3>
            {orders.map(o => (
                <div key={o.orderId}>
                    Order #{o.orderId} Current:{o.status}
                    <select onChange={(e) => changeStatus(o.orderId, e.target.value)}>
                        {statusList.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                </div>
            ))}
            <h3>User List</h3>
            {users.map(u => (
                <div key={u.userId}>{u.userName} | Role: {u.role}</div>
            ))}
            <div>
                <h4>Category / Product Management</h4>
                
            </div>
        </div>
    )
}
