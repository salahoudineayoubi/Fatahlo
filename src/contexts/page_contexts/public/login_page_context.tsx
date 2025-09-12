import type { TFunction } from "i18next"
import React, { createContext, useContext, useState } from "react"
import { useNavigate } from "react-router-dom"

import { useAppContext } from "../../app_context"
import useNetworkConnection from "../../../hooks/use_network_connection"
import useTranslate from "../../../hooks/use_translate"
import i18next from "../../../utils/localization"

type LoginFormData = {
  email: string
  password: string
}

type LoginPageContextProps = {
  onSubmit: (data: LoginFormData) => Promise<void>
  loading: boolean
  translate: TFunction<"translation", undefined>
  data: {
    label: string
    value: number
  }[]
}

const defaultValues: LoginPageContextProps = {
  onSubmit: async () => {},
  loading: false,
  translate: i18next.t,
  data: []
}

const LoginPageContext = createContext<LoginPageContextProps>(defaultValues)

export function LoginPageContextProvider(props: {
  children: React.ReactNode | React.ReactNode[]
}) {
  const { translate } = useTranslate()
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const { checkOnline } = useNetworkConnection()
  const {} = useAppContext()

  const [data, setData] = useState<{ label: string; value: number }[]>([
    { label: "example@email.com", value: 1 }
  ])

  async function onSubmit(form: LoginFormData) {
    if (!checkOnline(true)) {
      return
    }
    setLoading(true)
    try {
      // await api.login(form)
      navigate("/account")
    } catch (error) {
      // handle error
    } finally {
      setLoading(false)
    }
  }

  return (
    <LoginPageContext.Provider
      value={{
        onSubmit,
        loading,
        translate,
        data
      }}
    >
      {props.children}
    </LoginPageContext.Provider>
  )
}

export function useLoginPageContext() {
  const context = useContext(LoginPageContext)
  if (context === undefined) {
    throw new Error("LoginPage Context Error")
  }
  return context
}