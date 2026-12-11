import { useState } from "react";
import { createPortal } from "react-dom";

function Portal({
  handleClick,
  setAllTransactions,
  setAccountBalance,
}) {
  const [errors, setErrors] = useState({});

  function validateData(data) {
    const errors = {};

    if (data.title == "") {
      errors.title = "Enter  title";
    }

    if (data.amount == "") {
      errors.amount = "Enter amount";
    }

    if (data.type == "") {
      errors.type = "Enter transaction type";
    }

    if (data.category == "") {
      errors.category = "Enter transaction category";
    }

    if (data.date == "") {
      errors.date = "Enter transaction date";
    }

    setErrors(errors);
    return errors;
  }

  function handleForm(formData) {
    const data = {
      title: formData.get("title"),
      amount: formData.get("amount"),
      type: formData.get("type"),
      category: formData.get("category"),
      date: formData.get("date"),
    };

    if (Object.keys(validateData(data)).length) return;

    if (data.type == "expense") {
      setAccountBalance((pre) => pre - Number(data.amount));
    }

    if (data.type == "income") {
      setAccountBalance((pre) => pre + Number(data.amount));
    }

    setAllTransactions((pre) => [...pre, { ...data, id: crypto.randomUUID() }]);
  }

  return createPortal(
    <>
      <section className="min-w-80 bg-white">
        <form
          action={handleForm}
          className="flex flex-col gap-4 px-4 py-6 *:pb-6"
        >
          <div className="relative">
            <input type="text" placeholder="Title" name="title" />
            {errors.title ? (
              <span className="absolute bottom-0 left-0">{errors.title}</span>
            ) : null}
          </div>

          <div className="relative">
            <input type="number" placeholder="Amount" name="amount" />
            {errors.amount ? (
              <span className="absolute bottom-0 left-0">{errors.amount}</span>
            ) : null}
          </div>

          <div className="relative">
            <select name="type" id="type">
              <option value="" hidden>
                Type
              </option>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
            {errors.type ? (
              <span className="absolute bottom-0 left-0">{errors.type}</span>
            ) : null}
          </div>

          <div className="relative">
            <select name="category" id="category">
              <option value="" hidden>
                Category
              </option>
              <option value="food">Food and Grocery</option>
              <option value="travel">Travel</option>
              <option value="Education">Education</option>
            </select>
            {errors.category ? (
              <span className="absolute bottom-0 left-0">
                {errors.category}
              </span>
            ) : null}
          </div>

          <div className="relative">
            <input type="date" name="date" id="date" />
            {errors.date ? (
              <span className="absolute bottom-0 left-0">{errors.date}</span>
            ) : null}
          </div>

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
