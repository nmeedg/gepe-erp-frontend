import { Button, Checkbox, Form, Input, addToast } from "@heroui/react";
import {
  SaxEyeSlashTwotone,
  SaxEyeTwotone,
  SaxLockTwotone,
  SaxProfile2UserBulk,
} from "@meysam213/iconsax-react";
import { AxiosError, type AxiosResponse } from "axios";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { useCookies } from "react-cookie";
import { useNavigate } from "react-router";
import { LoaderIcon } from "~/components/icons";
import apiClient from "~/utils/apiClient";

function LoginComponent({
  setIsAuth,
  setUsername,
}: {
  setIsAuth: (isAuth: boolean) => void;
  setUsername: (username: string) => void;
}) {
  const [user, setUser] = useState<LoginUserForm>({
    username: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRemerberme] = useState(false);
  const [loading, setLoading] = useState(false);
  const [cookies, setCookie] = useCookies(["access_token"]);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    try {
      e.preventDefault();
      setLoading(true);
      const res = (await apiClient.post("/auth/login/", {
        ...user,
      })) as AxiosResponse<{
        access: string;
        refresh: string;
        "2fa_required": boolean;
        detail?: string;
      }>;
      console.log(res.data);

      if (res.data["2fa_required"]) {
        setUsername(user.username);
        setIsAuth(true);
        addToast({
          title: res.data.detail ?? "",
          color: "success",
        });
      } else {
        setCookie("access_token", res.data.access, {
          path: "/",
          expires: new Date(Date.now() + 1000 * 60 * 60 * 24 * 7),
        });
        addToast({
          title: "Bienvenue sur MyChurch",
          color: "success",
        });
        navigate("/dashboard");
      }
    } catch (error) {
      if (error instanceof AxiosError) {
        addToast({
          title: error.response?.data.detail ?? "",
          color: "danger",
        });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 20, x: 20 }}
        animate={{ opacity: 1, y: 0, x: 0 }}
        transition={{ duration: 0.5 }}
        className="w-[85%]"
      >
        <Form className="w-full" onSubmit={handleSubmit}>
          <div className="w-full">
            <h1 className="text-2xl font-bold py-2">
              Se connecter à{" "}
              <span className="text-blue-600">MyChurch</span>{" "}
            </h1>
            <p className="text-gray-400 text-sm">
              Gérez votre patrimoine ecclesiastique en <br></br> toute
              transparence
            </p>
            <div className="h-[5vh]"></div>
            <div className="flex flex-col text-start gap-5">
              <div className="">
                <span className="text-sm font-medium">Nom d'utilisateur</span>
                <Input
                  isRequired
                  errorMessage="Veuillez entrer un nom d'utilisateur valide"
                  name="username"
                  variant="bordered"
                  color="primary"
                  minLength={4}
                  isClearable
                  value={user.username}
                  onValueChange={(val) => setUser({ ...user, username: val })}
                  className="my-2"
                  startContent={
                    <SaxProfile2UserBulk className="size-6 text-gray-400" />
                  }
                  placeholder="Entrer votre nom d'utilisateur"
                  type="text"
                />
              </div>
              <div>
                <span className="text-sm font-medium">Mot de passe</span>
                <Input
                  isRequired
                  errorMessage="Veuillez entrer un mot de passe valide"
                  name="password"
                  variant="bordered"
                  color="primary"
                  placeholder="Entrer votre mot de passe"
                  className="my-2"
                  value={user.password}
                  onValueChange={(val) => setUser({ ...user, password: val })}
                  minLength={8}
                  startContent={
                    <>
                      <SaxLockTwotone className="text-gray-400 size-6" />
                    </>
                  }
                  endContent={
                    <div
                      className="hover: cursor-pointer"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? (
                        <SaxEyeSlashTwotone className="size-6 text-gray-500" />
                      ) : (
                        <SaxEyeTwotone className="size-6 text-gray-500" />
                      )}
                    </div>
                  }
                  type={showPassword ? "text" : "password"}
                />

                <div className="mt-5 ">
                  <Checkbox
                    size="sm"
                    checked={rememberMe}
                    onChange={(val) => setRemerberme(val.target.checked)}
                  >
                    Se souvenir de moi
                  </Checkbox>
                </div>
              </div>
            </div>
          </div>
          <div className="h-[5vh] "></div>
          <div className="w-full">
            <Button
              isLoading={loading}
              spinner={<LoaderIcon></LoaderIcon>}
              type="submit"
              color="primary"
              fullWidth
            >
              Se connecter
            </Button>
          </div>
        </Form>
      </motion.div>
    </AnimatePresence>
  );
}

export default LoginComponent;
