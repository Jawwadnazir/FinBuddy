import { Link } from "react-router-dom";
import { IoIosWallet } from "react-icons/io";

function Navigation() {
  return (
    <>
      <section className=" flex flex-col h-full py-4 px-6">

        <div className="flex flex-row items-center gap-2">
          <IoIosWallet />
          <span>FinBuddy</span>
        </div>

        <div className="flex flex-col gap-2 py-4 px-2">
          <Link to={"/dashboard"}>Dashboard</Link>
          <Link to={"/transactions"}>Transactions</Link>
        </div>
      </section>
    </>
  );
}

export default Navigation;
