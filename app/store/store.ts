import { create } from 'zustand'

interface StoreState {
    currentAccount: Account | null,
    allAccounts: Account[],
    setCurrentAccount: (e: any) => void,
    setAllAccounts: (e: any) => void
}

export const useAppStore = create<StoreState>((set) => ({
    currentAccount: null,
    allAccounts: [],
    setCurrentAccount: (account: any) => {
        set({ currentAccount: account })
    },
    setAllAccounts: (accounts: any) => {
        set({ allAccounts: accounts })
    }
}))