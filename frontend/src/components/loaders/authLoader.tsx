import { store } from "../../app/store";
import { logout, setAuth, setLoading } from "../../features/auth/auth.slice";
import api from "../../services/api";

export async function authLoader() {
  try {
    const response = await api.post("/auth/refresh");
    const result = response.data;

    console.log(result)

    if (result?.accessToken && result?.user) {
      store.dispatch(
        setAuth({
          user: result.user,
          accessToken: result.accessToken,
        })
      );
    } else {
      store.dispatch(logout());
    }
  } catch (error) {
    console.error("Refresh token failed:", error);
    store.dispatch(logout());
  } finally {
    store.dispatch(setLoading(false)); 
  }

  return null; 
}
