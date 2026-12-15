
import { useMemo, useState } from "react";
import {
  LayoutDashboard, Package, Truck, MapPin, Users,
  BarChart3, Settings, Search, Bell, Plus, ArrowUpRight,
  ArrowDownRight, MoreHorizontal, Clock, CheckCircle2,
  AlertCircle, PackageCheck, X, Menu, CalendarDays,
  ChevronDown, Filter, ArrowRight, Zap
} from "lucide-react";

import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer
} from "recharts";

import toast, { Toaster } from "react-hot-toast";
import "./App.css";

const initialShipments = [
  { id: "LT-2026-001", customer: "Aarav Enterprises", origin: "Mumbai", destination: "Nagpur", date: "15 Dec 2026", status: "In Transit", amount: 24500 },
  { id: "LT-2026-002", customer: "SolarTech Solutions", origin: "Pune", destination: "Delhi", date: "15 Dec 2026", status: "Delivered", amount: 38200 },
  { id: "LT-2026-003", customer: "Global Traders", origin: "Nagpur", destination: "Hyderabad", date: "14 Dec 2026", status: "Pending", amount: 18500 },
  { id: "LT-2026-004", customer: "Metro Distributors", origin: "Delhi", destination: "Jaipur", date: "14 Dec 2026", status: "In Transit", amount: 12700 },
  { id: "LT-2026-005", customer: "Green Energy Pvt.", origin: "Mumbai", destination: "Bangalore", date: "13 Dec 2026", status: "Delivered", amount: 52600 },
  { id: "LT-2026-006", customer: "Prime Logistics", origin: "Pune", destination: "Nagpur", date: "13 Dec 2026", status: "Delayed", amount: 9400 },
];

const chartData = [
  { day: "Mon", shipments: 32, delivered: 24 },
  { day: "Tue", shipments: 45, delivered: 34 },
  { day: "Wed", shipments: 38, delivered: 30 },
  { day: "Thu", shipments: 57, delivered: 42 },
  { day: "Fri", shipments: 49, delivered: 39 },
  { day: "Sat", shipments: 68, delivered: 53 },
  { day: "Sun", shipments: 55, delivered: 46 },
];

const navItems = [
  { label: "Dashboard", icon: LayoutDashboard },
  { label: "Shipments", icon: Package },
  { label: "Tracking", icon: MapPin },
  { label: "Fleet", icon: Truck },
  { label: "Customers", icon: Users },
  { label: "Analytics", icon: BarChart3 },
];

function StatusBadge({ status }) {
  const styles = {
    Delivered: "delivered",
    "In Transit": "transit",
    Pending: "pending",
    Delayed: "delayed",
  };

  return (
    <span className={`status-badge ${styles[status] || "pending"}`}>
      <span className="status-dot" />
      {status}
    </span>
  );
}

function ShipmentModal({ onClose, onAdd }) {
  const [form, setForm] = useState({
    customer: "",
    origin: "",
    destination: "",
    amount: "",
    status: "Pending",
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.customer || !form.origin || !form.destination || !form.amount) {
      toast.error("Please fill in all fields");
      return;
    }

    onAdd({
      ...form,
      amount: Number(form.amount),
      id: `LT-2026-${String(Date.now()).slice(-5)}`,
      date: new Date().toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
    });

    onClose();
    toast.success("Shipment added successfully!");
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-heading">
          <div>
            <span className="eyebrow">SHIPMENT MANAGEMENT</span>
            <h2>Create new shipment</h2>
            <p>Enter the shipment details below.</p>
          </div>
          <button className="icon-button" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="shipment-form">
          <label>
            Customer name
            <input
              value={form.customer}
              onChange={(e) => setForm({ ...form, customer: e.target.value })}
              placeholder="Enter customer name"
            />
          </label>

          <div className="form-row">
            <label>
              Origin
              <input
                value={form.origin}
                onChange={(e) => setForm({ ...form, origin: e.target.value })}
                placeholder="Starting city"
              />
            </label>
            <label>
              Destination
              <input
                value={form.destination}
                onChange={(e) => setForm({ ...form, destination: e.target.value })}
                placeholder="Delivery city"
              />
            </label>
          </div>

          <div className="form-row">
            <label>
              Shipment value (₹)
              <input
                type="number"
                min="1"
                value={form.amount}
                onChange={(e) => setForm({ ...form, amount: e.target.value })}
                placeholder="Enter amount"
              />
            </label>
            <label>
              Initial status
              <select
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value })}
              >
                <option>Pending</option>
                <option>In Transit</option>
                <option>Delivered</option>
                <option>Delayed</option>
              </select>
            </label>
          </div>

          <div className="modal-actions">
            <button type="button" className="secondary-button" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="primary-button">
              <Plus size={17} /> Create shipment
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function App() {
  const [shipments, setShipments] = useState(initialShipments);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [activeNav, setActiveNav] = useState("Dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const filteredShipments = useMemo(() => {
    return shipments.filter((shipment) => {
      const matchesSearch = [
        shipment.id,
        shipment.customer,
        shipment.origin,
        shipment.destination,
      ].join(" ").toLowerCase().includes(search.toLowerCase());

      const matchesFilter = filter === "All" || shipment.status === filter;
      return matchesSearch && matchesFilter;
    });
  }, [shipments, search, filter]);

  const addShipment = (shipment) => {
    setShipments((previous) => [shipment, ...previous]);
  };

  const stats = [
    {
      title: "Total Shipments",
      value: "1,284",
      change: "+12.8%",
      direction: "up",
      icon: Package,
      color: "blue",
      note: "vs. last month",
    },
    {
      title: "In Transit",
      value: "342",
      change: "+8.2%",
      direction: "up",
      icon: Truck,
      color: "purple",
      note: "vs. last month",
    },
    {
      title: "Delivered",
      value: "856",
      change: "+18.4%",
      direction: "up",
      icon: PackageCheck,
      color: "green",
      note: "vs. last month",
    },
    {
      title: "Delayed",
      value: "86",
      change: "-3.1%",
      direction: "down",
      icon: AlertCircle,
      color: "orange",
      note: "vs. last month",
    },
  ];

  return (
    <div className="app-shell">
      <Toaster position="top-right" toastOptions={{
        style: { background: "#182337", color: "#f1f5f9", border: "1px solid #29364a" }
      }} />

      <aside className={`sidebar ${sidebarOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-icon"><Package size={23} /></div>
          <div className="brand-name">Logi<span>Track</span><small>LOGISTICS MANAGEMENT</small></div>
          <button className="close-sidebar icon-button" onClick={() => setSidebarOpen(false)}>
            <X size={19} />
          </button>
        </div>

        <div className="workspace">
          <div className="workspace-avatar">LT</div>
          <div>
            <strong>LogiTrack Inc.</strong>
            <small>Workspace</small>
          </div>
          <ChevronDown size={16} />
        </div>

        <span className="nav-label">WORKSPACE</span>
        <nav className="navigation">
          {navItems.map(({ label, icon: Icon }) => (
            <button
              key={label}
              className={`nav-item ${activeNav === label ? "active" : ""}`}
              onClick={() => {
                setActiveNav(label);
                setSidebarOpen(false);
                if (label !== "Dashboard" && label !== "Shipments") {
                  toast(`${label} module is coming next!`);
                }
              }}
            >
              <Icon size={19} strokeWidth={1.8} />
              <span>{label}</span>
              {label === "Shipments" && <span className="nav-count">12</span>}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <span className="nav-label">PREFERENCES</span>
          <button className="nav-item" onClick={() => toast("Settings module coming soon!")}>
            <Settings size={19} /><span>Settings</span>
          </button>

          <div className="help-card">
            <div className="help-icon"><Zap size={17} /></div>
            <strong>Need assistance?</strong>
            <p>Our support team is here to help you.</p>
            <button onClick={() => toast("Support module coming soon!")}>
              Get support <ArrowRight size={14} />
            </button>
          </div>

          <div className="profile">
            <div className="profile-avatar">YS</div>
            <div className="profile-info">
              <strong>Yasmin Sheikh</strong>
              <small>Administrator</small>
            </div>
            <MoreHorizontal size={20} />
          </div>
        </div>
      </aside>

      {sidebarOpen && <div className="sidebar-backdrop" onClick={() => setSidebarOpen(false)} />}

      <main className="main-area">
        <header className="topbar">
          <div className="topbar-left">
            <button className="menu-button icon-button" onClick={() => setSidebarOpen(true)}>
              <Menu size={21} />
            </button>
            <div className="breadcrumb">
              <span>Workspace</span><span className="breadcrumb-slash">/</span>
              <strong>{activeNav}</strong>
            </div>
          </div>

          <div className="topbar-right">
            <div className="system-status"><span /> All systems operational</div>
            <button className="icon-button notification-button" onClick={() => toast("You're all caught up!")}>
              <Bell size={19} /><i />
            </button>
            <div className="topbar-date"><CalendarDays size={16} /> Dec 15, 2026</div>
          </div>
        </header>

        <div className="dashboard-content">
          <section className="welcome-row">
            <div>
              <span className="eyebrow">TUESDAY, DECEMBER 15, 2026</span>
              <h1>Good afternoon, Yasmin <span>✦</span></h1>
              <p>Here's what's happening with your logistics operations today.</p>
            </div>
            <button className="primary-button add-button" onClick={() => setShowModal(true)}>
              <Plus size={18} /> Add Shipment
            </button>
          </section>

          <section className="stats-grid">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <article className="stat-card" key={stat.title}>
                  <div className="stat-top">
                    <span className={`stat-icon ${stat.color}`}><Icon size={20} /></span>
                    <button className="more-button" onClick={() => toast(`${stat.title} overview`)}>
                      <MoreHorizontal size={19} />
                    </button>
                  </div>
                  <p className="stat-title">{stat.title}</p>
                  <div className="stat-bottom">
                    <h2>{stat.value}</h2>
                    <div className={`stat-change ${stat.direction}`}>
                      {stat.direction === "up" ? <ArrowUpRight size={15} /> : <ArrowDownRight size={15} />}
                      {stat.change}
                    </div>
                  </div>
                  <small>{stat.note}</small>
                </article>
              );
            })}
          </section>

          <section className="middle-grid">
            <article className="panel chart-panel">
              <div className="panel-heading">
                <div>
                  <h3>Shipment overview</h3>
                  <p>Track your shipment activity over time</p>
                </div>
                <select className="period-select" defaultValue="7 days">
                  <option>7 days</option>
                  <option>30 days</option>
                  <option>90 days</option>
                </select>
              </div>

              <div className="chart-legend">
                <span><i className="legend-blue" /> Total shipments</span>
                <span><i className="legend-teal" /> Delivered</span>
              </div>

              <div className="chart-container">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData} margin={{ top: 10, right: 8, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="blueGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#3988ff" stopOpacity={0.24} />
                        <stop offset="95%" stopColor="#3988ff" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="tealGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#20c7b5" stopOpacity={0.15} />
                        <stop offset="95%" stopColor="#20c7b5" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid stroke="#263349" strokeDasharray="4 5" vertical={false} />
                    <XAxis dataKey="day" stroke="#718096" tickLine={false} axisLine={false} tick={{ fontSize: 12 }} dy={10} />
                    <YAxis stroke="#718096" tickLine={false} axisLine={false} tick={{ fontSize: 11 }} />
                    <Tooltip
                      contentStyle={{ background: "#172337", border: "1px solid #334155", borderRadius: 10, color: "#fff" }}
                      itemStyle={{ color: "#dbeafe" }}
                    />
                    <Area type="monotone" dataKey="shipments" stroke="#3988ff" strokeWidth={2.5} fill="url(#blueGradient)" />
                    <Area type="monotone" dataKey="delivered" stroke="#20c7b5" strokeWidth={2.5} fill="url(#tealGradient)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </article>

            <article className="panel performance-panel">
              <div className="panel-heading">
                <div>
                  <h3>Delivery performance</h3>
                  <p>Overall delivery success rate</p>
                </div>
                <MoreHorizontal size={20} className="muted-icon" />
              </div>

              <div className="performance-circle">
                <svg viewBox="0 0 180 180">
                  <circle cx="90" cy="90" r="72" className="circle-track" />
                  <circle cx="90" cy="90" r="72" className="circle-progress" />
                </svg>
                <div className="circle-text">
                  <strong>94.2<span>%</span></strong>
                  <small>Success rate</small>
                </div>
              </div>

              <div className="performance-details">
                <div><span><i className="legend-blue" /> On-time deliveries</span><strong>94.2%</strong></div>
                <div><span><i className="legend-orange" /> Late deliveries</span><strong>5.8%</strong></div>
              </div>
              <div className="performance-footer"><CheckCircle2 size={15} /> Performance is above target</div>
            </article>
          </section>

          <section className="panel shipments-panel">
            <div className="panel-heading shipment-heading">
              <div>
                <h3>Recent shipments</h3>
                <p>Manage and monitor your latest shipments</p>
              </div>
              <button className="text-button" onClick={() => setActiveNav("Shipments")}>
                View all <ArrowRight size={16} />
              </button>
            </div>

            <div className="table-controls">
              <div className="search-box">
                <Search size={17} />
                <input
                  placeholder="Search shipments, customers..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
                <span>⌘ K</span>
              </div>
              <div className="filter-control">
                <Filter size={16} />
                <select value={filter} onChange={(e) => setFilter(e.target.value)}>
                  <option value="All">All statuses</option>
                  <option value="In Transit">In Transit</option>
                  <option value="Delivered">Delivered</option>
                  <option value="Pending">Pending</option>
                  <option value="Delayed">Delayed</option>
                </select>
              </div>
            </div>

            <div className="table-wrapper">
              <table className="shipment-table">
                <thead>
                  <tr>
                    <th>SHIPMENT ID</th>
                    <th>CUSTOMER</th>
                    <th>ROUTE</th>
                    <th>DATE</th>
                    <th>STATUS</th>
                    <th>VALUE</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {filteredShipments.map((shipment) => (
                    <tr key={shipment.id}>
                      <td><span className="shipment-id">{shipment.id}</span></td>
                      <td><strong className="customer-name">{shipment.customer}</strong></td>
                      <td>
                        <div className="route-cell">
                          <span>{shipment.origin}</span>
                          <ArrowRight size={13} />
                          <span>{shipment.destination}</span>
                        </div>
                      </td>
                      <td className="date-cell">{shipment.date}</td>
                      <td><StatusBadge status={shipment.status} /></td>
                      <td className="amount-cell">₹{shipment.amount.toLocaleString("en-IN")}</td>
                      <td>
                        <button className="more-button" onClick={() => toast(`Shipment ${shipment.id}`)}>
                          <MoreHorizontal size={19} />
                        </button>
                      </td>
                    </tr>
                  ))}
                  {filteredShipments.length === 0 && (
                    <tr><td colSpan="7" className="empty-state">No shipments found. Try another search.</td></tr>
                  )}
                </tbody>
              </table>
            </div>

            <div className="table-footer">
              <span>Showing <strong>{filteredShipments.length}</strong> of <strong>{shipments.length}</strong> shipments</span>
              <button className="text-button" onClick={() => { setSearch(""); setFilter("All"); }}>
                Clear filters <X size={14} />
              </button>
            </div>
          </section>

          <footer className="dashboard-footer">
            <span>© 2026 LogiTrack. All rights reserved.</span>
            <span><span className="footer-dot" /> System operational</span>
          </footer>
        </div>
      </main>

      {showModal && (
        <ShipmentModal onClose={() => setShowModal(false)} onAdd={addShipment} />
      )}
    </div>
  );
}

export default App;
