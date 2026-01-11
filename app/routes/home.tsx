import type { Route } from "./+types/home";
import { DashboardLayout } from "../components/DashboardLayout";

export function meta({ }: Route.MetaArgs) {
  return [
    { title: "Admin Dashboard" },
    { name: "description", content: "Admin Dashboard Home" },
  ];
}

export default function Home() {
  return (
    <DashboardLayout>
      <div className="card">
        <h2 style={{ marginTop: 0, marginBottom: '1rem' }}>Welcome back, User!</h2>
        <p style={{ color: 'var(--text-secondary)' }}>
          This is your empty admin dashboard. You can start building your features here.
        </p>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '1.5rem',
        marginTop: '1.5rem'
      }}>
        <div className="card">
          <h3 style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginTop: 0 }}>Total Users</h3>
          <div style={{ fontSize: '1.5rem', fontWeight: 700, marginTop: '0.5rem' }}>1,234</div>
        </div>
        <div className="card">
          <h3 style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginTop: 0 }}>Revenue</h3>
          <div style={{ fontSize: '1.5rem', fontWeight: 700, marginTop: '0.5rem' }}>$45,678</div>
        </div>
        <div className="card">
          <h3 style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginTop: 0 }}>Active Sessions</h3>
          <div style={{ fontSize: '1.5rem', fontWeight: 700, marginTop: '0.5rem' }}>89</div>
        </div>
      </div>
    </DashboardLayout>
  );
}
