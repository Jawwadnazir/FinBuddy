import DisplayStats from "./DisplayStats";
import { IoMdTrendingDown } from "react-icons/io";
import { IoMdTrendingUp } from "react-icons/io";
import { IoWalletOutline } from "react-icons/io5";
import Portal from "./Portal";
function Dashboard({ formDisplay, setFormDisplay, setAllTransactions, all }) {
  function handleClick() {
    setFormDisplay((pre) => !pre);
  }

  console.log(all);

  return (
    <>
      <section className="flex flex-col gap-12 px-4 py-4">
        <div>
          <div className="flex justify-between py-4">
            <span className="text-2xl">Dashboard</span>
            <button
              className="rounded bg-green-700 px-3 py-1 text-white"
              onClick={handleClick}
            >
              Add
            </button>
          </div>
          {formDisplay ? (
            <Portal
              handleClick={handleClick}
              setAllTransactions={setAllTransactions}
            />
          ) : null}
          <div className="p-20px flex items-center justify-evenly">
            <DisplayStats
              transactionType={"Income"}
              icon={<IoMdTrendingUp />}
              amount={"2000"}
              currency={"pkr"}
            />

            <DisplayStats
              transactionType={"Expense"}
              icon={<IoMdTrendingDown />}
              amount={"2000"}
              currency={"pkr"}
            />

            <DisplayStats
              transactionType={"Net"}
              icon={<IoWalletOutline />}
              amount={"2000"}
              currency={"pkr"}
            />
          </div>
        </div>

        <div>
          <h2 className="text-xl pb-4 font-medium">Recent Transactions</h2>
          <div className="relative min-h-60 rounded-2xl bg-[#F6F7FB] max-w-250 mx-auto">
            {all.length == 0 ? (
              <span className="absolute top-1/2 left-1/2">Add Transaction</span>
            ) : null}
          </div>
        </div>
      </section> 
    </>
  );
}

export default Dashboard;
