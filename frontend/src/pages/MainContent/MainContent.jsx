import Main from '../../components/Main/Main';
import Notes from '../Notes/Notes';
import About from '../About/About';

export default function MainContent({ activePage }) {
  const pages = {
    home: <Main />,
    notes: <Notes />,
    about: <About />,
  };

  return (
    <main className="app-main" id="main-content">
      {pages[activePage]}
    </main>
  );
}
