import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import { DailyPage } from './pages/DailyPage';
import { LibraryPage } from './pages/LibraryPage';
import { IdeaDetailsPage } from './pages/IdeaDetailsPage';
import { EmailPage } from './pages/EmailPage';

function App() {
  return (
    <HashRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<DailyPage />} />
          <Route path="/library" element={<LibraryPage />} />
          <Route path="/idea/:id" element={<IdeaDetailsPage />} />
          <Route path="/email" element={<EmailPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </HashRouter>
  );
}

export default App;