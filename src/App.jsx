import { HashRouter, Routes, Route } from "react-router-dom";

import Layout from "./components/Layout";

import Dashboard from "./pages/Dashboard";
import Upload from "./pages/Upload";
import Detection from "./pages/Detection";
import History from "./pages/History";
import Statistics from "./pages/Statistics";
import Reports from "./pages/Reports";
import Settings from "./pages/Settings";
import About from "./pages/About";


function NotFound() {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <h1 className="text-3xl font-bold text-gray-700">
        404 - Page Not Found
      </h1>
    </div>
  );
}


function App() {
  return (
    <HashRouter>

      <Routes>

        <Route element={<Layout />}>

          <Route
            path="/"
            element={<Dashboard />}
          />

          <Route
            path="/upload"
            element={<Upload />}
          />

          <Route
            path="/detection"
            element={<Detection />}
          />

          <Route
            path="/history"
            element={<History />}
          />

          <Route
            path="/statistics"
            element={<Statistics />}
          />

          <Route
            path="/reports"
            element={<Reports />}
          />

          <Route
            path="/settings"
            element={<Settings />}
          />

          <Route
            path="/about"
            element={<About />}
          />

          <Route
            path="*"
            element={<NotFound />}
          />

        </Route>

      </Routes>

    </HashRouter>
  );
}


export default App;