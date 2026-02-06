"use client";

import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

const page = () => {
  const { login } = useAuth();
  const router = useRouter();

  const handleLogin = () => {
    const fakeUser = {
      id: 1,
      name: "Ujjwal",
      email: "ujjwalbhatt@yop.mail",
    };
    login(fakeUser);
    router.push("../../home");
  };
  return (
    <>
      {" "}
      <div className="container">
        <div className="login-card mt-5">
          <h2>Login Page</h2>
          <button onClick={handleLogin} className="btn-primary btn">
            Login
          </button>
        </div>
      </div>
    </>
  );
};

export default page;
