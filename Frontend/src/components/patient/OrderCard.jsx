function OrderCard({ testName, status }) {
  return (
    <div className="p-4 border rounded shadow bg-white">
      <h3 className="font-bold">{testName}</h3>
      <p>
        Status:{" "}
        <span
          className={
            status === "Completed"
              ? "text-green-600 font-semibold"
              : "text-yellow-500 font-semibold"
          }
        >
          {status}
        </span>
      </p>
    </div>
  );
}

export default OrderCard;
