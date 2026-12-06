import DisplayStats from "./DisplayStats";
import { IoMdTrendingDown } from "react-icons/io";
import { IoMdTrendingUp } from "react-icons/io";
import { IoWalletOutline } from "react-icons/io5";
import Portal from "./Portal";
function Dashboard() {
  return (
    <>
      <section className="flex flex-col gap-2">
        <div className="flex justify-between">
          <span className="text-2xl">Dashboard</span>
          <button className="bg-green-700 px-2 py-1 text-white">Add</button>
        </div>
        <Portal />
        <div className="p-20px flex gap-5">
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
            transactionType={"Income"}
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
