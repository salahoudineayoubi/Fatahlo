import type { TFunction } from "i18next"
import React, { createContext, useContext, useState } from "react"
import { useNavigate } from "react-router-dom"

import { useAppContext } from "../../app_context"
import useNetworkConnection from "../../../hooks/use_network_connection"
import useTranslate from "../../../hooks/use_translate"
import i18next from "../../../utils/localization"

type RecoveryPageContextProps = {
  onSubmit: (data: any) => Promise<void>
  loading: boolean
  translate: TFunction<"translation", undefined>
}

const defaultValues: RecoveryPageContextProps = {
  onSubmit: async () => {},
  loading: false,
  translate: i18next.t
}

const RecoveryPageContext = createContext(defaultValues)

export function RecoveryPageContextProvider(props: {
  children: React.ReactNode | React.ReactNode[]
}) {
  const { translate } = useTranslate()
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const { checkOnline } = useNetworkConnection()
  const {} = useAppContext()

  async function onSubmit(data: any) {
    if (!checkOnline(true)) {
      return
    }
    setLoading(true)

    try {
      console.log("Password recovery data:", data)

      navigate("/public/verify-password")
    } catch (error) {
      console.error("Erreur de récupération du mot de passe:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <RecoveryPageContext.Provider
      value={{
        ...defaultValues,
        onSubmit,
        loading,
        translate
      }}
    >
      {props.children}
    </RecoveryPageContext.Provider>
  )
}

export function useRecoveryPageContext() {
  const context = useContext(RecoveryPageContext)
  if (context === undefined) {
    throw new Error("RecoveryPage Context Error")
  }
  return context
}
