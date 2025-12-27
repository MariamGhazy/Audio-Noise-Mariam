// src/components/RequireName.tsx (conceptual snippet)
import { Navigate, Outlet } from 'react-router-dom';
import { useUser } from '../user/UserContext';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { loadUserFromFile } from '../store/userThunks';
import { useEffect } from 'react';

const RequireName = () => {
  const { userName } = useUser();           // you said you store it in context (not localStorage)
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (userName) {
      // hydrate Redux from users.json for this user
      dispatch(loadUserFromFile(userName));
    }
  }, [userName, dispatch]);

  if (!userName) return <Navigate to="/" replace />;
  return <Outlet />;
};

export default RequireName;
