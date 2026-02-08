import { MultiImages } from "./ui/imagePicker";
import { useDropzone } from "./ui/dropzone";
import { LoaderIcon } from "./icons";
import apiClient from "../utils/apiClient";

import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  useDisclosure,
  addToast,
  Button,
  Input,
  SelectItem,
  Select,
} from "@heroui/react";
import { type FormEvent, useState } from "react";

export function CreateAccount({
  isOpen,
  onOpen,
  onOpenChange,
  revalidate,
}: {
  isOpen: boolean;
  onOpen: () => void;
  onOpenChange: () => void;
  revalidate: () => void;
}) {
  const [files, setFiles] = useState<File[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const dropzone = useDropzone({
    onDropFile: async (file: File) => {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      setFiles((prev) => [...prev, file]);
      return {
        status: "success",
        result: URL.createObjectURL(file),
      };
    },
    validation: {
      accept: {
        "image/*": [".png", ".jpg", ".jpeg"],
      },
      maxSize: 10 * 1024 * 1024,
      maxFiles: 3,
    },
  });

  const handleSubmit = async (
    e: FormEvent<HTMLFormElement>,
    close: () => void
  ) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const formData = new FormData();
    formData.append("numero", data.numero);
    formData.append("banque", data.banque);
    formData.append("type_compte", data.type);
    formData.append("description", data.nom);
    if (files.length > 0) {
      formData.append("justificatif", files[0]);
    }
    try {
      setIsLoading(true);
      await apiClient.post("/finance/comptes/", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      addToast({
        color: "success",
        title: "Nouveau compte crée avec succès",
      });
    //   revalidate();
      window.location.reload()
      close();
    } catch (error) {
      console.log(error);
      addToast({
        title: "Une erreur est survenue",
        color: "danger",
      });
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <Modal
      isOpen={isOpen}
      size="lg"
      backdrop="blur"
      onOpenChange={onOpenChange}
      scrollBehavior="outside"
    >
      <ModalContent>
        {(onClose) => (
          <form
            onSubmit={(e) => {
              handleSubmit(e, onClose);
            }}
          >
            <ModalHeader className="flex flex-col gap-1">
              Nouveau compte
            </ModalHeader>
            <ModalBody>
              <div className="flex flex-col w-full gap-5">
                <div className="w-full space-y-2">
                  <div className="text-sm font-medium"> Nom </div>
                  <Input
                    color="primary"
                    variant="bordered"
                    labelPlacement="outside"
                    name="nom"
                    isRequired
                    placeholder="Entrer le nom du compte"
                  ></Input>
                </div>
                <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2 ">
                    <div className="text-sm  font-medium">
                      Numero banquaire{" "}
                    </div>
                    <Input
                      color="primary"
                      variant="bordered"
                      name="numero"
                      labelPlacement="outside"
                      placeholder="Entrer le numero du compte"
                    ></Input>
                  </div>
                  <div className="space-y-2 ">
                    <div className="text-sm font-medium"> Banque </div>
                    <Input
                      color="primary"
                      variant="bordered"
                      labelPlacement="outside"
                      name="banque"
                      placeholder="Entrer le nom de la banque"
                    ></Input>
                  </div>
                </div>
                <div className="w-full">
                  <Select
                    isRequired
                    label="Type de compte"
                    className="w-full"
                    name="type"
                    placeholder="Selectionner votre type de compte"
                  >
                    <SelectItem key={"EPARGNE"}>Compte d'epargne</SelectItem>
                    <SelectItem key={"COURANT"}>Compte courant</SelectItem>
                  </Select>
                </div>
                <div className="w-full">
                  <MultiImages dropzone={dropzone} />
                </div>
              </div>
            </ModalBody>
            <ModalFooter>
              <Button color="danger" variant="light" onPress={onClose}>
                Annuler
              </Button>
              <Button
                isLoading={isLoading}
                spinner={<LoaderIcon></LoaderIcon>}
                color="primary"
                type="submit"
              >
                Creer
              </Button>
            </ModalFooter>
          </form>
        )}
      </ModalContent>
    </Modal>
  );
}

export default CreateAccount;
