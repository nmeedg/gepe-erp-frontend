import { useState } from "react";
import LoginComponent from "../login/LoginComponent";
import VerifyComponent from "~/login/Verify";

function Login() {
  const [isAuth, setIsAuth] = useState(false);
  const [username, setUsername] = useState("");

  return (
    <>
      <div className="min-h-screen w-full bg-gray-100  flex items-center justify-center overflow-hidden inset-0 ">
        <div className="max-w-5xl  shadow-lg bg-white grid md:grid-cols-2 overflow-hidden rounded-2xl w-full h-screen lg:h-[80vh] ">
          <div className="p-5 flex items-center justify-center relative">
            <div className=" absolute p-8 inset-0">
              <div className="flex items-center gap-2">
                <img className="size-4" src="/logo-icon.svg"></img>
                <span className="text-blue-600 font-bold">MyChurch</span>
              </div>
            </div>
            {isAuth ? (
              <VerifyComponent setIsAuth={setIsAuth} username={username} />
            ) : (
              <LoginComponent setUsername={setUsername} setIsAuth={setIsAuth} />
            )}
          </div>
          <div className="h-full md:block hidden rounded-2xl bg-gray-900"></div>
        </div>
      </div>
    </>
  );
}

export default Login;
