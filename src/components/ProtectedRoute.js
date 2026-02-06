import { useAuth } from '@/context/AuthContext'
import { useRouter } from 'next/navigation';
import React, { useEffect } from 'react'

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push("../../login"); 
    }
  }, [user, loading]);  

  if (loading) return <p>Loading Now......</p>

  return user ? children : null;
}

export default ProtectedRoute;