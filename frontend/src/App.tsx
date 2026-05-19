import { AppHeader } from './components/AppHeader';
import { PublicationsPage } from './features/publications/PublicationsPage';

const App = () => {
  return (
    <div className="app-shell">
      <AppHeader />
      <PublicationsPage />
      <footer className="app-footer">
        <span>Publication Manager &middot; Prueba técnica</span>
      </footer>
    </div>
  );
};

export default App;
