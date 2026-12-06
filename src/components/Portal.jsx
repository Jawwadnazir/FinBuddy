import { createPortal } from "react-dom";

function Portal() {
  function handleSubmit(e) {
    e.preventDefault();
    console.dir(e.target);
  }

  return createPortal(
    <>
      <section>
        <form
          action=""
          className="flex flex-col gap-3 px-4 py-6"
          onSubmit={handleSubmit}
        >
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
          <button>Submit</button>
        </form>
      </section>
    </>,
    document.getElementById("portal"),
  );
}

export default Portal;
