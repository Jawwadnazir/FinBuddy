function DisplayStats({ transactionType, icon, amount, currency }) {
  const currencyType = {
    pkr: "PKR",
    ind: "IND",
    dollar: "$",
  };

  return (
    <>
      <div className=" basis-[200px] shrink bg-[#F6F7FB] p-5 border-none rounded-2xl">
        <div className="flex justify-between items-center">
          <h2>{transactionType}</h2>
          {icon}
        </div>
        <span>{`${currencyType[currency]} ${amount}`}</span>
      </div>
    </>
  );
}

export default DisplayStats;
