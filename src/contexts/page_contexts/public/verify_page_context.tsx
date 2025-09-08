import type { TFunction } from "i18next";
import React, { createContext, useContext, useState } from "react";
import { useNavigate } from "react-router-dom";

import { useAppContext } from "../../app_context";
import useNetworkConnection from "../../../hooks/use_network_connection";
import useTranslate from "../../../hooks/use_translate";
import i18next from "../../../utils/localization";

type VerifyPageContextProps = {
  onSubmit: (data: any) => Promise<void>;
  loading: boolean;
  translate: TFunction<"translation", undefined>;
};

const defaultValues: VerifyPageContextProps = {
  onSubmit: async () => {},
  loading: false,
  translate: i18next.t
};

const VerifyPageContext = createContext(defaultValues);

export function VerifyPageContextProvider(props: { children: React.ReactNode | React.ReactNode[] }) {
  const { translate } = useTranslate();
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { checkOnline } = useNetworkConnection();
  const {} = useAppContext();

  async function onSubmit(data: any) {
    if (!checkOnline(true)) {
      return;
    }

    setLoading(true);

    try {
      console.log("Verification data:", data);

    
      navigate("/verify/success");
    } catch (error) {
      console.error("Erreur de vérification :", error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <VerifyPageContext.Provider
      value={{
        ...defaultValues,
        onSubmit,
        loading,
        translate
      }}
    >
      {props.children}
    </VerifyPageContext.Provider>
  );
}

export function useVerifyPageContext() {
  const context = useContext(VerifyPageContext);
  if (context === undefined) {
    throw new Error("VerifyPage Context Error");
  }
  return context;
}
