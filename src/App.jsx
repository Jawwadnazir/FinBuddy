import { Route, Routes } from "react-router-dom";
import Dashboard from "./components/Dashboard";
import Navigation from "./components/Navigation";
import { useState } from "react";

function App() {
  const [formDisplay, setFormDisplay] = useState(false);
  return (
    <>
      <section className="flex h-full">
        <div className=" bg-[#F6F7FB] gap-2">
          <Navigation />
        </div>

        <div className="shrink-6 grow-6">
          <Routes>
            <Route
              path="dashboard"
              element={
                <Dashboard
                  formDisplay={formDisplay}
                  setFormDisplay={setFormDisplay}
                />
              }
            />
          </Routes>
        </div>
      </section>
    </>
  );
}

export default App;
