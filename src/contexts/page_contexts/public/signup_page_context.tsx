import type { TFunction } from "i18next"
import React, { createContext, useContext, useState } from "react"
import { useNavigate } from "react-router-dom"

import { useAppContext } from "../../app_context"
import useNetworkConnection from "../../../hooks/use_network_connection"
import useTranslate from "../../../hooks/use_translate"
import i18next from "../../../utils/localization"

// Typage des données du formulaire d'inscription
export type SignupFormData = {
  firstName: string
  lastName: string
  email: string
  password: string
  newsletter: boolean
}

// Définir le type des données du contexte
type SignupPageContextProps = {
  onSubmit: (data: SignupFormData) => Promise<void>
  loading: boolean
  translate: TFunction<"translation", undefined>
}

// Valeurs par défaut du contexte
const defaultValues: SignupPageContextProps = {
  onSubmit: async () => {},
  loading: false,
  translate: i18next.t
}

// Création du contexte
const SignupPageContext = createContext<SignupPageContextProps>(defaultValues)

export function SignupPageContextProvider(props: { children: React.ReactNode | React.ReactNode[] }) {
  const { translate } = useTranslate()
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const { checkOnline } = useNetworkConnection()
  const {} = useAppContext() 

  // Fonction pour gérer l'envoi du formulaire d'inscription
  async function onSubmit(data: SignupFormData) {
    if (!checkOnline(true)) {
      return
    }
    setLoading(true)
    try {
      // await api.signup(data)
      navigate("/welcome")
    } catch (error) {
      console.error("Erreur lors de l'inscription :", error)
      // Gérer les erreurs si nécessaire
    } finally {
      setLoading(false)
    }
  }

  return (
    <SignupPageContext.Provider
      value={{
        onSubmit,
        loading,
        translate
      }}
    >
      {props.children}
    </SignupPageContext.Provider>
  )
}

export function useSignupPageContext() {
  const context = useContext(SignupPageContext)
  if (context === undefined) {
    throw new Error("SignupPage Context Error")
  }
  return context
}