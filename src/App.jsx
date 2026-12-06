import { Route, Routes } from "react-router-dom";
import Dashboard from "./components/Dashboard";
import Navigation from "./components/Navigation";

function App() {
  return (
    <>
      <section className="flex h-full gap-4">
        <Navigation />
        <section className="shrink grow-2 p-5">
          <Routes>
            <Route path="dashboard" element={<Dashboard />} />
          </Routes>
        </section>
      </section>
    </>
  );
}

export default App;
