import { createPortal } from "react-dom";

function Portal({ handleClick }) {
  return createPortal(
    <>
      <section className="bg-white">
        <form action="" className="flex flex-col gap-4 px-4 py-6">
          <input type="text" placeholder="Title" name="title" />
          <div>
            <input type="number" placeholder="Amount" name="amount" />
            <select name="type" id="type">
              <option value="" hidden>
                Type
              </option>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
          </div>
          <input type="date" name="date" id="date" />

          <div className="flex justify-evenly *:rounded *:px-2 *:py-1">
            <button className="bg-green-600 text-white">Submit</button>
            <button className="bg-red-600 text-white" onClick={handleClick}>
              Cancel
            </button>
          </div>
        </form>
      </section>
    </>,
    document.getElementById("portal"),
  );
}

export default Portal;
