// Practice 1: show a message based on isLoggedIn.
function LoginStatus({ isLoggedIn }) {
  return <p>{isLoggedIn ? "Welcome User" : "Please Login"}</p>;
}

export default LoginStatus;
