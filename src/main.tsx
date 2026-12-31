import { createRoot } from 'react-dom/client';
import './styles/globals.css';
import { App } from './app/App';
import { ErrorBoundary } from './shared/ui/ErrorBoundary';

const root = document.getElementById('root');
if (!root) throw new Error('Missing application root');

createRoot(root).render(
  <ErrorBoundary fallback={<main className="wrap">
    <h1>Hungry Bites is unavailable</h1>
    <p>Reload the page to try again.</p>
    <button type="button" onClick={() => location.reload()}>Reload page</button>
  </main>}>
    <App />
  </ErrorBoundary>,
);
