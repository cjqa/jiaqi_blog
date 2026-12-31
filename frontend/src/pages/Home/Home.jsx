import { useLocation, useNavigate } from 'react-router-dom';
import Header from '../../components/Header';
import Sidebar from '../../components/Sidebar';
import MainContent from '../MainContent/MainContent';
import './Home.css';

export default function Home() {
  const location = useLocation();
  const navigate = useNavigate();
  const activePage = location.pathname === '/notes'
    ? 'notes'
    : location.pathname === '/about'
      ? 'about'
      : 'home';

  function handlePageChange(page) {
    const paths = { home: '/', notes: '/notes', about: '/about' };
    navigate(paths[page]);
  }

  return (
    <div className="app-shell">
      <Header />

      <div className="app-body">
        <Sidebar activePage={activePage} onChange={handlePageChange} />
        <MainContent activePage={activePage} />
      </div>
    </div>
  );
}
