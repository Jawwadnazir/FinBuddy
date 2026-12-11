function Transactions({ allTransaction }) {
  return (
    <>
      <section className="px-6 py-8">
        <h1 className="pb-6 text-3xl font-medium">All Transactions</h1>
        <div className="min-h-100 rounded-2xl bg-[#F6F7FB]">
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
      </section>
    </>
  );
}

export default Transactions;
