import Button from "@components/button"
import AnchorTemporaryDrawer, { Anchor } from "@components/drawer"
import TextInput from "@components/text_input"
import { PhoneData } from "@components/text_input/sub_components/phone_input"
import { isValidPhoneNumber } from "@constants/validation"
import { yupResolver } from "@hookform/resolvers/yup"
import useControlledForm from "@hooks/use_controlled_form"
import useTranslate from "@hooks/use_translate"
import { Box, Stack } from "@mui/material"
import { useMemo } from "react"
import * as yup from "yup"

export type SignUpFormData = {
  phone: PhoneData
  institution: string
}

export default function BecomeSellerOrForwarder({
  open,
  onClose,
  userType,
  loading,
  anchor,
  onSubmit
}: {
  open: boolean
  loading?: boolean
  anchor?: Anchor
  onClose: () => void
  onSubmit?: () => void
  userType: "seller" | "forwarder"
}) {
  const { translate } = useTranslate()

  const schema = useMemo(
    () =>
      yup.object({
        institution: yup.string().required(),

        phone: yup
          .object()
          .shape({
            value: yup
              .string()
              .required(translate("phone_number_is_not_valid")),
            dialCode: yup
              .string()
              .required(translate("phone_number_is_not_valid")),
            countryCode: yup
              .string()
              .required(translate("phone_number_is_not_valid"))
          })
          .test(
            "phone_number_is_not_valid",
            translate("phone_number_is_not_valid"),
            isValidPhoneNumber
          )
      }),

    [translate]
  )

  const {
    control,
    handleSubmit,
    setValue,
    formState: { isValid }
  } = useControlledForm<SignUpFormData>({
    resolver: yupResolver(schema),
    mode: "all",
    defaultValues: {
      phone: { value: "90", dialCode: "", countryCode: "" }
    }
  })

  return (
    <AnchorTemporaryDrawer
      anchor={anchor || "right"}
      open={open}
      onClose={onClose}
      title={userType === "seller" ? "Become Seller" : "Become Forwarder"}
    >
      <Stack gap={2}>
        <TextInput<SignUpFormData>
          type="phone"
          name="phone"
          control={control}
          label={translate("phone_number")}
          placeholder={translate("phone_number")}
          disabled={loading}
          required
        />

        <TextInput<SignUpFormData>
          label={translate(
            userType === "seller" ? "shop_name" : "company_name"
          )}
          disabled={loading}
          name="institution"
          control={control}
          autoComplete="family-name"
          placeholder={translate(
            userType === "seller"
              ? "sign_up_shop_name_placeholder"
              : "sign_up_company_name_placeholder"
          )}
          required
        />

        <Box pt={4} sx={{ textAlign: "end" }}>
          <Button
            size="large"
            loading={loading}
            onClick={handleSubmit(onSubmit ? onSubmit : () => {})}
            disabled={!isValid}
          >
            {translate("send")}
          </Button>
        </Box>
      </Stack>
    </AnchorTemporaryDrawer>
  )
}
