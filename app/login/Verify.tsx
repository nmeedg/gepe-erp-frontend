import { Alert, Button, Form, InputOtp, addToast } from "@heroui/react";
import { SaxArrowLeft1Twotone } from "@meysam213/iconsax-react";
import { AxiosError, type AxiosResponse } from "axios";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { useCookies } from "react-cookie";
import { useNavigate } from "react-router";
import { LoaderIcon } from "~/components/icons";
import apiClient from "~/utils/apiClient";
function VerifyComponent({
  setIsAuth,
  username,
}: {
  setIsAuth: (isAuth: boolean) => void;
  username: string;
}) {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [cookies, setCookie] = useCookies(["access_token"]);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    try {
      e.preventDefault();
      setLoading(true);
      const res = (await apiClient.post("/auth/2fa/verify/", {
        otp: code,
        username,
      })) as AxiosResponse<{
        access: string;
        refresh: string;
        detail?: string;
      }>;
      setCookie("access_token", res.data.access, {
        path: "/",
        expires: new Date(Date.now() + 1000 * 60 * 60 * 24 * 7),
      });
      addToast({
        title: "Bienvenue sur MyChurch",
        color: "success",
      });
      navigate("/dashboard");
    } catch (error) {
      if (error instanceof AxiosError) {
        addToast({
          title: error.response?.data.detail ?? "Une erreur est survenue",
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
        className="w-[85%] "
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Button
          size="sm"
          onPress={() => setIsAuth(false)}
          color="primary"
          variant="flat"
          startContent={
            <>
              <SaxArrowLeft1Twotone className="size-4" />
            </>
          }
        >
          Retour a la page de connexion
        </Button>
        <div className="h-[2vh] "></div>
        <h1 className="text-2xl font-bold my-3">Vérification en deux étapes</h1>
        <p className="text-gray-400">
          Cette étape permet de guarantir la sécurité de vos données
        </p>
        <div className="h-[5vh] "></div>
        <Alert
          color="primary"
          description={
            "Le code de vérification est disponible dans l'application d'authentification sur votre mobile"
          }
          title={""}
        />
        <Form className="my-5 w-full" onSubmit={(e) => handleSubmit(e)}>
          <div className="w-full">
            <div className="w-full">
              <span className="font-medium text-sm">Entrer votre code</span>
              <InputOtp
                value={code}
                onValueChange={(val) => setCode(val)}
                errorMessage="Entrer un code de vérification valide"
                isRequired
                autoFocus
                fullWidth
                size="lg"
                radius="lg"
                length={6}
              />
            </div>
            <div className="my-4">
              <div className="h-[5vh] "></div>
              <Button
                fullWidth
                type="submit"
                color="primary"
                isLoading={loading}
                spinner={<LoaderIcon></LoaderIcon>}
              >
                Verifier
              </Button>
            </div>
          </div>
        </Form>
      </motion.div>
    </AnimatePresence>
  );
}

export default VerifyComponent;
