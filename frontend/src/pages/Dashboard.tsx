import { useNavigate } from "react-router-dom";
import { useAppDispatch } from "../app/hook";
import { logoutApi } from "../features/auth/auth.api";
import { logout } from "../features/auth/auth.slice";

const Dashboard = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logoutApi();
    dispatch(logout());
    navigate("/login", { replace: true });
  };
  return (
    <div className="min-h-screen flex justify-center flex-col gap-4 items-center text-xl">
      Dashboard
      <button onClick={handleLogout}>Logout</button>
    </div>
  );
};

export default Dashboard;
