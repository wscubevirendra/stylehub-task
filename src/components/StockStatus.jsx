// Practice 2: show stock message based on the stock number.
function StockStatus({ stock }) {
  return <p>{stock > 0 ? "In Stock" : "Out Of Stock"}</p>;
}

export default StockStatus;
