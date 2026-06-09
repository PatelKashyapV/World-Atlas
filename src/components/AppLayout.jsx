import { Outlet } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import './AppLayout.css';

export default function AppLayout() {
  return (
    <div className="app-layout">
      <Header />
      <main className="main-content">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
