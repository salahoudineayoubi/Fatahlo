import { useNetworkState } from "@uidotdev/usehooks"

import useTranslate from "./use_translate"
import { showErrorToast } from "../utils/toast"

export default function useNetworkConnection() {
  const { online } = useNetworkState()
  const { translate } = useTranslate()

  function checkOnline(withErrorToast?: boolean) {
    if (!online && withErrorToast) {
      showErrorToast(translate("internet_connection_error"))
    }

    return online
  }
  return { online, checkOnline }
}
