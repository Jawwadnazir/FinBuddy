import DisplayStats from "./DisplayStats";
import { IoMdTrendingDown } from "react-icons/io";
import { IoMdTrendingUp } from "react-icons/io";
import { IoWalletOutline } from "react-icons/io5";
import Portal from "./Portal";
function Dashboard({ formDisplay, setFormDisplay }) {
  function handleClick() {
    setFormDisplay((pre) => !pre);
  }

  return (
    <>
      <section className="flex flex-col gap-2 px-4 py-4">
        <div className="flex justify-between py-4">
          <span className="text-2xl">Dashboard</span>
          <button
            className="rounded bg-green-700 px-3 py-1 text-white"
            onClick={handleClick}
          >
            Add
          </button>
        </div>
        {formDisplay ? <Portal handleClick={handleClick} /> : null}
        <div className="p-20px flex justify-evenly items-center">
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
      </section>
    </>
  );
}

export default Dashboard;
