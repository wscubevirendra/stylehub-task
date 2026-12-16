// Practice 6: voting eligibility based on age.
function AgeStatus({ age }) {
  return <p>{age >= 18 ? "You Can Vote" : "You Cannot Vote"}</p>;
}

export default AgeStatus;
