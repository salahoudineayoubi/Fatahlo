import type { TFunction } from "i18next"
import React, { createContext, useContext } from "react"
import { useNavigate } from "react-router-dom"

import { useAppContext } from "../../app_context"
import useTranslate from "../../../hooks/use_translate"
import i18next from "../../../utils/localization"

type PaymentPageContextProps = {
  translate: TFunction<"translation", undefined>
}

const defaultValues: PaymentPageContextProps = {
  translate: i18next.t
}

const PaymentPageContext = createContext(defaultValues)

export function PaymentPageContextProvider(props: {
  children: React.ReactNode | React.ReactNode[]
}) {
  const { translate } = useTranslate()
  const navigate = useNavigate()
  const {} = useAppContext()

  return (
    <PaymentPageContext.Provider
      value={{
        ...defaultValues,
        translate
      }}
    >
      {props.children}
    </PaymentPageContext.Provider>
  )
}

export function usePaymentPageContext() {
  const context = useContext(PaymentPageContext)
  if (context === undefined) {
    throw new Error("PaymentPage Context Error")
  }
  return context
}
