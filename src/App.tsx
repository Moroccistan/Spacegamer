/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { GoogleAnalytics } from './components/GoogleAnalytics';
import { InAppBrowserDialog } from './components/InAppBrowserDialog';
import { LanguageProvider } from './i18n';
import { HomePage } from './pages/HomePage';
import { GameRouteResolver } from './pages/GameRouteResolver';
import { NotFoundPage } from './pages/NotFoundPage';

export default function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <GoogleAnalytics />
        <InAppBrowserDialog />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/:slug" element={<GameRouteResolver step="main" />} />
          <Route path="/:slug/next" element={<GameRouteResolver step="next" />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </BrowserRouter>
    </LanguageProvider>
  );
}
