import { GoogleLogin, type CredentialResponse } from "@react-oauth/google";
import { useAppDispatch } from "../app/hook";
import { loginSuccess } from "../features/auth/auth.slice";
import { loginApi } from "../features/auth/auth.api";
import { useNavigate } from "react-router-dom";
import { message } from "antd";

export default function SocialLogins() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const handleSuccess = async (response: CredentialResponse) => {
    try {
      const { data } = await loginApi({
        provider: "google",
        token: response.credential,
      });
      dispatch(loginSuccess(data));
      navigate("/");
    } catch (err) {
      console.log(err);
      message.error("Social login failed");
    }
  };

  return (
    <div className="flex flex-col items-center w-full my-4">
      <div className="relative w-full flex items-center py-4">
        <div className="flex-grow border-t border-gray-300"></div>
        <span className="flex-shrink mx-4 text-gray-400 text-sm">OR</span>
        <div className="flex-grow border-t border-gray-300"></div>
      </div>
      <GoogleLogin
        onSuccess={handleSuccess}
        onError={() => message.error("Google Login Failed")}
        useOneTap
        theme="outline"
        width="100%"
      />
    </div>
  );
}
