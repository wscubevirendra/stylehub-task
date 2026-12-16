// Practice 4: show if a discount is available.
function DiscountStatus({ discount }) {
  return <p>{discount > 0 ? "Discount Available" : "No Discount"}</p>;
}

export default DiscountStatus;
