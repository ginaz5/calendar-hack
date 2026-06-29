import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./css/reset.css";
import "./index.css";
import Index from "./Index";
import App from "./App";
import { DndProvider } from "react-dnd-multi-backend";
import { HTML5toTouch } from "rdndmb-html5-to-touch";
import { QueryParamProvider } from "use-query-params";
import { WindowHistoryAdapter } from "use-query-params/adapters/window";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { I18nextProvider } from "react-i18next";
import i18n from "./i18n";
import About from "./About";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <I18nextProvider i18n={i18n}>
    <DndProvider options={HTML5toTouch}>
      <QueryParamProvider adapter={WindowHistoryAdapter}>
          <div className="app">
            <BrowserRouter basename="/hacks/calendarhack">
              <Routes>
                <Route path="/" element={<Index />} >
                  <Route index path="/" element={<App />}/>
                  <Route path="about" element={<About />}/>
                </Route>
              </Routes>
            </BrowserRouter>
          </div>
      </QueryParamProvider>
    </DndProvider>
    </I18nextProvider>
  </StrictMode>,
);
