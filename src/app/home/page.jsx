"use client";

import ProtectedRoute from "@/components/ProtectedRoute";
import { useAuth } from "@/context/AuthContext";

const Page = () => {
  const { user } = useAuth();
  return (
    <ProtectedRoute>
      <div className="container">
        <div className="mt-5">
          <h2>Home Page</h2>
          <p>Welcome {user?.name}</p>
        </div>
      </div>
    </ProtectedRoute>
  );
};

export default Page;
