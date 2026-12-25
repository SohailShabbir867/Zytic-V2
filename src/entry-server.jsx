
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { AppRoutes } from './App';

export function renderPage(path, base = '/') {
  return renderToString(
    <StaticRouter basename={base} location={path}>
      <AppRoutes />
    </StaticRouter>
  );
}
