// Practice 5: button text changes when isLoading is true.
function ButtonStatus({ isLoading }) {
  return (
    <button className="rounded-full bg-ink px-5 py-2 text-sm text-white">
      {isLoading ? "Loading..." : "Submit"}
    </button>
  );
}

export default ButtonStatus;
