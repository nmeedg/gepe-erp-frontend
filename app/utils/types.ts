type LoginUserForm = {
    username: string
    password: string
}
type VerifyUserForm = {
    code: string
}

type Account = {
    numero: string;
    banque: string;
    type_compte: string;
    solde: number;
    justificatif: string;
    description: string
}