import { Button, addToast } from "@heroui/react";
import { SaxSend2Outline } from "@meysam213/iconsax-react";
import { useDisclosure } from "@heroui/react";
import { PlusCircleIcon, PlusIcon } from "lucide-react";
import { useEffect } from "react";
import ComplexDropdownMenu from "~/components/dropdown-menu-07";
import { useLoaderData, useRevalidator } from "react-router";
import apiClient from "~/utils/apiClient";
import { useAppStore } from "~/store/store";
import FinanceContent from "./financeContent";
import { CreateAccount } from "~/components/CreateAccount";

export async function clientLoader() {
  try {
    const res = await apiClient.get("/finance/comptes/");
    return res.data as Account[];
  } catch (error) {
    addToast({
      title: "Erreur lors de la recuperation des données",
    });
    return [];
  }
}

function Compte() {
  const accounts = useLoaderData<typeof clientLoader>();
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  const { currentAccount, allAccounts, setAllAccounts, setCurrentAccount } =
    useAppStore();

  const { revalidate, state } = useRevalidator();

  useEffect(() => {
    const updateData = () => {
      setAllAccounts(accounts ?? []);
      if (accounts.length > 0) {
        if (!currentAccount) {
          setCurrentAccount(accounts[0]);
        }
      }
    };

    updateData();
  }, []);

  return (
    <div>
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-extrabold">Mes Comptes</h1>
        {allAccounts.length > 0 && <ComplexDropdownMenu openCreateAccount={onOpen} />}
      </div>
      <div className="h-[5vh] "></div>
      {accounts.length == 0 ? (
        <div className="flex h-[73vh] text-center flex-col items-center gap-10 justify-center grow">
          <img src="/images/empty-box.png"></img>
          <p className="text-sm text-muted-foreground md:w-1/2">
            Vous n'avez pas encore de compte,{" "}
            <span className="text-primary-500 font-medium hover:cursor-pointer">
              cliquez ici
            </span>{" "}
            pour en creer un, Un compte vous permettra de suivre vos
            transactions financieres au sein de l'eglise
          </p>
          <Button
            color="primary"
            onPress={onOpen}
            startContent={<PlusIcon></PlusIcon>}
          >
            Créer un compte
          </Button>
        </div>
      ) : (
        <div>
          <div>
            <h4 className="text-muted-foreground capitalize text-sm">
              total balance
            </h4>
            <div className="flex flex-col sm:flex-row items-start gap-4 sm:items-center py-2 justify-between">
              <span className="text-3xl font-bold">
                <span>{currentAccount?.solde ?? 0}</span> FCFA
              </span>
              <div className="flex flex-wrap flex-row gap-4">
                <Button
                  color="primary"
                  startContent={<PlusCircleIcon size={20} />}
                >
                  Nouvelle Recette
                </Button>
                <Button
                  startContent={
                    <SaxSend2Outline className="size-5"></SaxSend2Outline>
                  }
                >
                  Nouvelle Depense
                </Button>
                {/* <Button startContent={<SaxMoneysOutline className="size-5" />}>Budget</Button> */}
              </div>
            </div>
          </div>
          <div className="h-[3vh] "></div>
          <>
            <FinanceContent />
          </>
        </div>
      )}
      <CreateAccount
        isOpen={isOpen}
        revalidate={revalidate}
        onOpen={onOpen}
        onOpenChange={onOpenChange}
      ></CreateAccount>
    </div>
  );
}

export default Compte;
