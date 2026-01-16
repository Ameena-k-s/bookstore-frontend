import { Button } from "flowbite-react";
import { useNavigate } from "react-router-dom";

function LoginRequired() {
  const navigate = useNavigate();

  return (
    <div className="h-screen flex flex-col justify-center items-center bg-amber-50">
      <h1 className="text-4xl mb-4">Login Required</h1>
      <p className="text-xl mb-6">
        Please login to explore our full collection of books.
      </p>
      <Button className="!bg-amber-950" onClick={() => navigate("/login")}>
        Go to Login
      </Button>
    </div>
  );
}

export default LoginRequired;