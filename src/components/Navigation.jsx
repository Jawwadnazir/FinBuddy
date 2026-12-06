import { Link } from "react-router-dom";
import { IoIosWallet } from "react-icons/io";

function Navigation() {
  return (
    <>
      <section className="flex h-full shrink grow flex-col gap-4 bg-[#F6F7FB] p-4">


        <div className="flex flex-row items-center gap-2">
          <IoIosWallet />
          <span>FinBuddy</span>
        </div>


        <div className="flex flex-col *:p-2 ">
          <Link to={"/dashboard"}>Dashboard</Link>
          <Link to={"/transactions"}>Transactions</Link>
        </div>


      </section>
    </>
  );
}

export default Navigation;
