import { useEffect, useState } from 'react';
import axios from 'axios';
import './App.css';
const API_BASE = "http://localhost:5000/api";


axios.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

function App() {
    const getRoleFromToken = () => {
        const token = localStorage.getItem("token");
        if (!token) return "";
        try {
            const payload = JSON.parse(atob(token.split(".")[1]));
            return payload.role || payload["http://schemas.microsoft.com/ws/2008/06/identity/claims/role"] || "";
        } catch {
            return "";
        }
    };

    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [name, setName] = useState("");
    const [price, setPrice] = useState("");
    const [stock, setStock] = useState("");
    const [categoryId, setCategoryId] = useState("");
    const [searchText, setSearchText] = useState("");

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [email, setEmail] = useState("");
    const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem("token"));
    const [isAdmin, setIsAdmin] = useState(getRoleFromToken() === "Admin");
    const [tab, setTab] = useState("login");

    const [view, setView] = useState("home");
    const [selectedCatId, setSelectedCatId] = useState(null);

    const [favourites, setFavourites] = useState([]);
    const [shoppingList, setShoppingList] = useState([]);
    const [pastOrders, setPastOrders] = useState([]);

    const [file, setFile] = useState(null);
    const [preview, setPreview] = useState("");
    const [imageUrl, setImageUrl] = useState("");
    const [description, setDescription] = useState("");
    const [unit, setUnit] = useState("pcs");

    const fetchProducts = async () => {
        const res = await axios.get(`${API_BASE}/Products`);
        setProducts(res.data);
    };
    const fetchCategories = async () => {
        try {
            const res = await axios.get(`${API_BASE}/Categories`);
            console.log("Got Category", res.data);
            setCategories(res.data);
        } catch (err) {
            console.error("Category error", err);
        }
    };

    const handleFileChange = (e) => {
        const f = e.target.files[0];
        if (!f) return;
        setFile(f);
        setPreview(URL.createObjectURL(f));
    };

    const uploadImage = async () => {
        if (!file) return alert("Please select an image first");
        const fd = new FormData();
        fd.append("file", file);
        const res = await axios.post(`${API_BASE}/Upload/image`, fd);
        setImageUrl(res.data.url);
        alert("Image uploaded successfully");
    };

    const addProduct = async () => {
        try {
            await axios.post(`${API_BASE}/Products`, {
                name,
                price: Number(price),
                stock: Number(stock),
                categoryId: Number(categoryId),
                description,
                imageUrl,
                unit
            });
            fetchProducts();
            setName(""); setPrice(""); setStock(""); setCategoryId("");
            setDescription(""); setUnit("pcs");
            setFile(null); setPreview(""); setImageUrl("");
        } catch (err) {
            alert("Add product failed");
        }
    };

    const register = async () => {
        try {
            await axios.post(`${API_BASE}/Auth/register`, { username, email, password });
            alert("Register success");
            setTab("login");
        } catch (err) { alert("Register failed"); }
    };
    const login = async () => {
        try {
            const res = await axios.post(`${API_BASE}/Auth/login`, { username, password });
            localStorage.setItem("token", res.data.token);
            setIsLoggedIn(true);
            setIsAdmin(getRoleFromToken() === "Admin");
            fetchProducts();
            fetchCategories();
        } catch (err) { alert("Login failed"); }
    };
    const logout = () => {
        localStorage.removeItem("token");
        setIsLoggedIn(false);
        setIsAdmin(false);
        setView("home");
        setProducts([]);
        setCategories([]);
    };

    useEffect(() => {
        if (isLoggedIn) {
            fetchProducts();
            fetchCategories();
        }
    }, [isLoggedIn]);

    const catIcons = [
        { label: "Fruits & Vegetables", icon: "🥕", cid: 1 },
        { label: "Bakery", icon: "🥐", cid: 2 },
        { label: "Meat & Seafood", icon: "🐟", cid: 3 },
        { label: "Dairy & Eggs", icon: "🥛", cid: 4 },
        { label: "Deli & Ready Meals", icon: "🍗", cid: 5 },
        { label: "Pantry", icon: "🥫", cid: 6 }
    ]

    let filteredProducts = [...products];
    if (searchText.trim()) {
        filteredProducts = filteredProducts.filter(p => p.name.toLowerCase().includes(searchText.toLowerCase()))
    }
    if (selectedCatId !== null) {
        filteredProducts = filteredProducts.filter(p => p.categoryId === selectedCatId)
    }

    const toggleFav = (pid) => {
        if (favourites.includes(pid)) {
            setFavourites(favourites.filter(x => x !== pid))
        } else {
            setFavourites([...favourites, pid])
        }
    }

    const addToShopping = (pid) => {
        if (!shoppingList.includes(pid)) {
            setShoppingList([...shoppingList, pid])
        }
    }

    const buyItem = (product) => {
        setPastOrders([...pastOrders, { ...product, buyTime: new Date().toLocaleString() }])
        alert(`Purchased ${product.name}`)
    }

    const renderProductCards = (list) => {
        return (
            <div className="product-grid">
                {list.map(p => (
                    <div className="product-card" key={p.productId}>
                        {p.imageUrl && (
                            <img src={`http://localhost:5000${p.imageUrl}`} alt={p.name} style={{ width: 140, height: 140, objectFit: "cover", borderRadius: 8 }} />
                        )}
                        <h4>{p.name}</h4>
                        <p>${p.price} / {p.unit}</p>
                        <p>Stock: {p.stock}</p>
                        <p style={{ fontSize: 12, color: "#666" }}>{p.description}</p>
                        {isLoggedIn && (
                            <div style={{ display: "flex", gap: "6px", marginTop: 8 }}>
                                <button onClick={() => toggleFav(p.productId)}>
                                    {favourites.includes(p.productId) ? "❤️" : "🤍"}
                                </button>
                                <button onClick={() => addToShopping(p.productId)}>Add List</button>
                                <button onClick={() => buyItem(p)}>Buy</button>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        )
    }

    return (
        <div className="app">
            <div className="top-banner">
                Operated for 10 years
            </div>

            <header className="header">
                <div className="header-inner">
                    <div className="logo">FreshMarket</div>
                    <div className="search-bar">
                        <select>
                            <option>Groceries</option>
                        </select>
                        <input
                            placeholder="Search"
                            value={searchText}
                            onChange={(e) => setSearchText(e.target.value)}
                        />
                        <button>🔍</button>
                    </div>
                    <div className="auth-area">
                        {isLoggedIn
                            ? <button onClick={logout} className="btn-logout">Sign Out</button>
                            : <div className="guest-text">Hi Guest<br /><button onClick={() => setTab("login")}>Sign In or Register</button></div>
                        }
                    </div>
                </div>
            </header>

            <nav className="main-nav">
                <span onClick={() => { setView("home"); setSelectedCatId(null) }} style={{ cursor: "pointer" }}>Shop Aisles</span>
                <span>Flyer & Deals</span>
                <span>Discover</span>
                <span>Pharmacy & Wellness</span>
                <div className="nav-right">
                    <span onClick={() => setView("purchases")} style={{ cursor: "pointer" }}>Past Purchases</span>
                    <span onClick={() => setView("favourites")} style={{ cursor: "pointer" }}>Favourites</span>
                    <span onClick={() => setView("shoppinglist")} style={{ cursor: "pointer" }}>Shopping List</span>
                </div>
            </nav>

            {view === "home" && (
                <>
                    <section className="hero">
                        <div className="hero-text-card">
                            <h2>Savour the Season</h2>
                            <p>Kick off the holiday season with fresh finds, baking needs, hosting, celebrating, and limited-time Christmas flavours, all in one place!</p>
                            <button className="hero-btn">Explore Christmas Flavours</button>
                        </div>
                    </section>

                    <section className="icon-categories">
                        {catIcons.map((item, idx) => (
                            <div
                                className="icon-cat-item"
                                key={idx}
                                onClick={() => setSelectedCatId(item.cid)}
                                style={{ cursor: "pointer" }}
                            >
                                <div className="icon">{item.icon}</div>
                                <p>{item.label}</p>
                            </div>
                        ))}
                    </section>
                </>
            )}

            {!isLoggedIn && (
                <div className="auth-modal">
                    <div className="auth-card">
                        <div className="auth-tabs">
                            <button className={tab === "login" ? "active" : ""} onClick={() => setTab("login")}>Sign In</button>
                            <button className={tab === "register" ? "active" : ""} onClick={() => setTab("register")}>Register</button>
                        </div>
                        <div className="auth-form">
                            <input placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} />
                            {tab === "register" && <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />}
                            <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
                            {tab === "login"
                                ? <button onClick={login} className="btn-primary">Sign In</button>
                                : <button onClick={register} className="btn-primary">Register</button>
                            }
                        </div>
                    </div>
                </div>
            )}

            <main className="container">
                {isLoggedIn && isAdmin && view === "home" && (
                    <div className="add-form">
                        <h3>Add New Product</h3>
                        <div className="form-row">
                            <input placeholder="Product Name" value={name} onChange={(e) => setName(e.target.value)} />
                            <input placeholder="Price" type="number" value={price} onChange={(e) => setPrice(e.target.value)} />
                            <input placeholder="Stock" type="number" value={stock} onChange={(e) => setStock(e.target.value)} />
                            <input placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} />
                            <input placeholder="Unit (kg/pcs)" value={unit} onChange={(e) => setUnit(e.target.value)} />
                            <select
                                value={categoryId}
                                onChange={(e) => setCategoryId(e.target.value)}
                            >
                                <option value="">Select Category</option>
                                {categories?.map(c => (
                                    <option key={c.categoryId} value={c.categoryId}>
                                        {c.name}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div style={{ margin: "10px 0" }}>
                            <input type="file" accept="image/png,image/jpeg,image/webp" onChange={handleFileChange} />
                            {preview && <img src={preview} alt="preview" style={{ width: 120, margin: 8 }} />}
                            <button type="button" onClick={uploadImage} style={{ marginLeft: 8 }}>Upload Image</button>
                        </div>
                        <button onClick={addProduct} className="btn-primary">Submit</button>
                    </div>
                )}

                {view === "home" && (
                    <>
                        <h3>Products</h3>
                        {renderProductCards(filteredProducts)}
                    </>
                )}

                {view === "purchases" && (
                    <>
                        <h3>Past Purchases</h3>
                        {pastOrders.length === 0 ? <p>No purchase history yet.</p> : renderProductCards(pastOrders)}
                    </>
                )}
                {view === "favourites" && (
                    <>
                        <h3>Favourites</h3>
                        {favourites.length === 0 ? <p>No favourites yet.</p> : renderProductCards(products.filter(p => favourites.includes(p.productId)))}
                    </>
                )}
                {view === "shoppinglist" && (
                    <>
                        <h3>Shopping List</h3>
                        {shoppingList.length === 0 ? <p>Shopping list is empty.</p> : renderProductCards(products.filter(p => shoppingList.includes(p.productId)))}
                    </>
                )}
            </main>
        </div>
    )
}

export default App;
