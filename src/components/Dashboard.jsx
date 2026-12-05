import DisplayStats from "./DisplayStats";
import { IoMdTrendingDown } from "react-icons/io";
import { IoMdTrendingUp } from "react-icons/io";
import { IoWalletOutline } from "react-icons/io5";
function Dashboard() {
  return (
    <>
      <section className="flex p-20px gap-5 ">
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
      </section>
    </>
  );
}

export default Dashboard;
