import {HeroUIProvider} from '@heroui/react'
import {ToastProvider} from "@heroui/toast";
import { CookiesProvider } from 'react-cookie';

export function ThemeProvider({children}: {children: React.ReactNode}) {
  return (
    <CookiesProvider>
      <HeroUIProvider>
        <ToastProvider />
        {children}
      </HeroUIProvider>
    </CookiesProvider>
  )
}