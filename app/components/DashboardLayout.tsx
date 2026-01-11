import { Sidebar } from "./Sidebar";
import { Header } from "./Header";

interface DashboardLayoutProps {
    children: React.ReactNode;
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
    return (
        <div className="dashboard-container">
            <Sidebar />
            <Header />
            <main className="dashboard-main">
                {children}
            </main>
        </div>
    );
}
