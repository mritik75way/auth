import { RouterProvider } from "react-router-dom";
import { router } from "./routes/AppRoutes";
import { GoogleOAuthProvider } from "@react-oauth/google";

const App = () => {
  return (
    <GoogleOAuthProvider clientId={import.meta.env.VITE_GOOGLE_CLIENT_ID as string}>
      <RouterProvider router={router} />
    </GoogleOAuthProvider>
  );
};

export default App;
