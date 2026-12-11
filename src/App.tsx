import { useEffect } from "react";
import { BrowserRouter } from "react-router-dom";
import { AppRoutes } from "./router";
import { I18nextProvider } from "react-i18next";
import i18n from "./i18n";
import { AuthProvider } from "./context/AuthContext";
import { LanguageProvider } from "./context/LanguageContext";
import AccountGuard from "@/components/feature/AccountGuard";
import ActivityTracker from "@/components/feature/ActivityTracker";
import { ensureQuestionBankSeeded } from "@/lib/questionBank";


function App() {
  useEffect(() => {
    void ensureQuestionBankSeeded();
  }, []);

  return (
    <I18nextProvider i18n={i18n}>
      <AuthProvider>
        <LanguageProvider>
          <BrowserRouter basename={__BASE_PATH__}>
            <AccountGuard>
              <ActivityTracker />
              <AppRoutes />
            </AccountGuard>
          </BrowserRouter>
        </LanguageProvider>
      </AuthProvider>
    </I18nextProvider>
  );
}

export default App;