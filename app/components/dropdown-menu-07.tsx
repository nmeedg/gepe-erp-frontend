import { Avatar, AvatarFallback } from "~/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "~/components/ui/dropdown-menu";
import {
  BadgeInfo,
  BanknoteArrowUpIcon,
  Edit2Icon,
  PlusCircleIcon,
  SquarePenIcon,
} from "lucide-react";
import { useAppStore } from "~/store/store";
import {
  Badge,
  Button,
  Card,
  Chip,
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
  useDisclosure,
  Image,
  CardFooter,
} from "@heroui/react";
import { useState } from "react";
import { LoaderIcon } from "./icons";
import { useIsMobile } from "~/hooks/use-mobile";

export default function ComplexDropdownMenu({
  openCreateAccount,
}: {
  openCreateAccount: () => void;
}) {
  const { currentAccount, allAccounts, setCurrentAccount } = useAppStore();
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  const [isLoading, setIsLoading] = useState(false);
  const isMobile = useIsMobile();

  return (
    <div>
      <DropdownMenu>
        <DropdownMenuTrigger className="flex items-center bg-muted p-3 rounded-xl gap-3">
          <Avatar>
            <AvatarFallback className="bg-primary text-primary-foreground">
              {currentAccount?.description.charAt(0)}
            </AvatarFallback>
          </Avatar>
          <div className="text-start sm:flex hidden flex-col">
            <p className="text-sm font-medium">
              {currentAccount?.description ?? "No name"}
            </p>
            <p className="text-xs text-muted-foreground">
              {currentAccount?.banque ?? ""}{" "}
            </p>
          </div>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="mt-2 w-72">
          <DropdownMenuItem className="py-3">
            <Avatar>
              <AvatarFallback className="bg-primary text-primary-foreground">
                {currentAccount?.description.charAt(0)}
              </AvatarFallback>
            </Avatar>
            <div className="ml-1 flex flex-col">
              <p className="text-sm font-medium">
                {currentAccount?.description ?? "No name"}
              </p>
              <p className="text-xs text-muted-foreground">
                {currentAccount?.banque ?? ""}
              </p>
            </div>
          </DropdownMenuItem>
          <DropdownMenuSeparator />

          <DropdownMenuItem onClick={onOpen} className="flex-col items-start">
            <div className="flex items-center gap-1">
              <BadgeInfo className="mr-1 h-[18px] w-[18px]" />
              <span className="font-medium leading-none">Details</span>
            </div>
            <p className="text-muted-foreground">Voir les infos du compte</p>
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuLabel>Tous les comptes</DropdownMenuLabel>
          <DropdownMenuGroup>
            {allAccounts.map((e) => (
              <DropdownMenuItem
                onClick={() => {
                  setCurrentAccount(e);
                }}
              >
                <BanknoteArrowUpIcon className="mr-1" /> {e.description}
              </DropdownMenuItem>
            ))}
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            onClick={openCreateAccount}
            className="text-primary"
          >
            <PlusCircleIcon className="text-primary"></PlusCircleIcon>
            Ajouter un Compte
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <Modal
        isOpen={isOpen}
        size={isMobile ? "full" : "xl"}
        backdrop="blur"
        onOpenChange={onOpenChange}
      >
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="flex items-center justify-between gap-1">
                <span>Informations du compte</span>
                {/* <Button
                  isIconOnly
                  radius="full"
                  color="danger"
                  variant="flat"
                  startContent={<SquarePenIcon size={16}></SquarePenIcon>}
                ></Button> */}
              </ModalHeader>
              <ModalBody>
                <div className="grid grid-cols-1 w-full gap-5 sm:grid-cols-2">
                  <div className="w-full gap-2 flex flex-col">
                    <h5 className="text-xs text-muted-foreground">
                      Nom du compte
                    </h5>
                    <span className="font-medium">
                      {currentAccount?.description}{" "}
                    </span>
                  </div>
                  <div className="w-full gap-2 flex flex-col">
                    <h5 className="text-xs text-muted-foreground">Banque</h5>
                    <span className="font-medium">
                      {currentAccount?.banque}{" "}
                    </span>
                  </div>
                  <div className="grid grid-cols-2">
                    <div className="w-full gap-2 flex flex-col">
                      <h5 className="text-xs text-muted-foreground">
                        Solde total
                      </h5>
                      <Chip
                        color="primary"
                        variant="flat"
                        className=" capitalize"
                      >
                        {" "}
                        {currentAccount?.solde} FCFA
                      </Chip>
                    </div>
                    <div className="w-full gap-2 flex flex-col">
                      <h5 className="text-xs text-muted-foreground">
                        Type de compte
                      </h5>
                      <Chip
                        color="success"
                        variant="flat"
                        className=" capitalize"
                      >
                        {" "}
                        {currentAccount?.type_compte.toLocaleLowerCase()}
                      </Chip>
                    </div>
                  </div>
                  <div>
                    <h5 className="text-xs text-muted-foreground">
                      Piece justificative
                    </h5>
                    <div className="mt-3">
                      <Image
                        alt="Woman listing to music"
                        className="object-contain bg-gray-200"
                        width={200}
                        height={200}
                        src={currentAccount?.justificatif ?? ""}
                      />
                    </div>
                  </div>
                  <div className="h-[3vh] "></div>
                </div>
              </ModalBody>
              <ModalFooter>
                <Button color="danger" variant="flat" onPress={onClose}>
                  Fermer
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
    </div>
  );
}
