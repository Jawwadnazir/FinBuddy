import DisplayStats from "./DisplayStats";
import { IoMdTrendingDown } from "react-icons/io";
import { IoMdTrendingUp } from "react-icons/io";
import { IoWalletOutline } from "react-icons/io5";
import Portal from "./Portal";
function Dashboard({
  formDisplay,
  setFormDisplay,
  setAllTransactions,
  allTransaction,
  setAccountBalance,
  accountBalance,
}) {
  const income = allTransaction
    .filter((trans) => trans.type === "income")
    .reduce((acc, current) => {
      acc = acc + Number(current.amount);
      return acc;
    }, 0);
  console.log(income);
  function handleClick() {
    setFormDisplay((pre) => !pre);
  }

  const expense = allTransaction
    .filter((trans) => trans.type === "expense")
    .reduce((acc, current) => {
      acc = acc + Number(current.amount);
      return acc;
    }, 0);
  console.log(income, expense);

  console.log(allTransaction);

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
              setAccountBalance={setAccountBalance}
              accountBalance={accountBalance}
            />
          ) : null}
          <div className="p-20px flex items-center justify-evenly">
            <DisplayStats
              transactionType={"Income"}
              icon={<IoMdTrendingUp />}
              amount={String(income)}
              currency={"pkr"}
            />

            <DisplayStats
              transactionType={"Expense"}
              icon={<IoMdTrendingDown />}
              amount={String(expense)}
              currency={"pkr"}
            />

            <DisplayStats
              transactionType={"Net"}
              icon={<IoWalletOutline />}
              amount={String(income - expense)}
              currency={"pkr"}
            />
          </div>
        </div>

        <div>
          <h2 className="pb-4 text-xl font-medium">Recent Transactions</h2>
          <div className="relative mx-auto min-h-60 max-w-250 rounded-2xl bg-[#F6F7FB]">
            <div className="flex items-center border-b border-solid border-black px-4 py-2">
              <span className="grow-3">Title</span>
              <span className="grow">Type</span>
              <span className="grow">Category</span>
              <span className="grow">Amount</span>
              <span className="grow">Date</span>
            </div>
            {allTransaction.length == 0 ? (
              <span className="absolute top-1/2 left-1/2">Add Transaction</span>
            ) : (
              allTransaction.map((trans) => {
                return (
                  <div
                    id={trans.id}
                    className="flex items-center border-b border-solid border-black px-4 py-2"
                  >
                    <span className="grow-3">{trans.title}</span>
                    <span className="grow">{trans.type}</span>
                    <span className="grow">{trans.category}</span>
                    <span className="grow">{trans.amount}</span>
                    <span className="grow">{trans.date}</span>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </section>
    </>
  );
}

export default Dashboard;
