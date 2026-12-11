import { Route, Routes } from "react-router-dom";
import Dashboard from "./components/Dashboard";
import Navigation from "./components/Navigation";
import { useState } from "react";
import Transactions from "./components/Transactions";

function App() {
  const [formDisplay, setFormDisplay] = useState(false);
  const [allTransaction, setAllTransaction] = useState([]);
  const [accountBalance, setAccountBalance] = useState(0);
  console.log(allTransaction);
  return (
    <>
      <section className="flex h-full">
        <div className="gap-2 bg-[#F6F7FB]">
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
                  setAllTransactions={setAllTransaction}
                  allTransaction={allTransaction}
                  setAccountBalance={setAccountBalance}
                  accountBalance={accountBalance}
                />
              }
            />

            <Route path="transactions" element={<Transactions allTransaction={allTransaction} />} />
          </Routes>
        </div>
      </section>
    </>
  );
}

export default App;
