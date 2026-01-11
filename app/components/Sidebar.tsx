import { Link, useLocation } from "react-router";

export function Sidebar() {
    const location = useLocation();
    const isActive = (path: string) => location.pathname === path;

    const navItems = [
        { name: "Dashboard", path: "/" },
        { name: "Analytics", path: "/analytics" },
        { name: "Customers", path: "/customers" },
        { name: "Settings", path: "/settings" },
    ];

    return (
        <aside className="dashboard-sidebar">
            <div className="sidebar-logo">
                <span style={{ color: "var(--accent-color)" }}>⚡</span> Admin
            </div>
            <nav className="sidebar-nav">
                {navItems.map((item) => (
                    <Link
                        key={item.path}
                        to={item.path}
                        className={`nav-item ${isActive(item.path) ? "active" : ""}`}
                    >
                        {item.name}
                    </Link>
                ))}
            </nav>
        </aside>
    );
}
