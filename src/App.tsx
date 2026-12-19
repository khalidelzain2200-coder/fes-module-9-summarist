import React from "react";
import { HashRouter, Navigate, Route, Routes } from "react-router-dom";
import { AuthModal } from "./components/AuthModal";
import { AppLayout } from "./components/AppLayout";
import { HomePage } from "./pages/HomePage";
import { ForYouPage } from "./pages/ForYouPage";
import { BookDetailsPage } from "./pages/BookDetailsPage";
import { PlayerPage } from "./pages/PlayerPage";
import { ChoosePlanPage } from "./pages/ChoosePlanPage";
import { SettingsPage } from "./pages/SettingsPage";
import { LibraryPage } from "./pages/LibraryPage";

export const App: React.FC = () => {
  return (
    <HashRouter>
      <AuthModal />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/choose-plan" element={<ChoosePlanPage />} />
        <Route
          path="/for-you"
          element={
            <AppLayout>
              <ForYouPage />
            </AppLayout>
          }
        />
        <Route
          path="/library"
          element={
            <AppLayout>
              <LibraryPage />
            </AppLayout>
          }
        />
        <Route
          path="/book/:id"
          element={
            <AppLayout>
              <BookDetailsPage />
            </AppLayout>
          }
        />
        <Route
          path="/player/:id"
          element={
            <AppLayout>
              <PlayerPage />
            </AppLayout>
          }
        />
        <Route
          path="/settings"
          element={
            <AppLayout>
              <SettingsPage />
            </AppLayout>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </HashRouter>
  );
};

export default App;
