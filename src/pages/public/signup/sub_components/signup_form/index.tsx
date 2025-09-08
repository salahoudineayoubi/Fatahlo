import { yupResolver } from "@hookform/resolvers/yup"
import Box from "@mui/material/Box"
import Typography from "@mui/material/Typography"
import { useEffect, useMemo } from "react"
import * as yup from "yup"
import Button from "@components/button"
import TextInput from "@components/text_input"
import { emailRegex, isValidPhoneNumber } from "@constants/validation"
import useControlledForm from "@hooks/use_controlled_form"
import useTranslate from "@hooks/use_translate"
import styles from "./styles"
import { PhoneData } from "@components/text_input/sub_components/phone_input"
import { Stack } from "@mui/material"
import { useWatch } from "react-hook-form"

export type SignUpFormData = {
  email: string
  password: string
  phone: PhoneData
  firstName: string
  lastName: string
}

export default function SignupForm({
  onSubmit,
  loading
}: {
  onSubmit: (data: SignUpFormData) => void | Promise<void>
  loading?: boolean
}) {
  const { translate } = useTranslate()

  const schema = useMemo(
    () =>
      yup.object({
        firstName: yup
          .string()
          .min(4, translate("first_name_must_be_min_4_chars"))
          .required(translate("first_name_required")),
        lastName: yup
          .string()
          .min(4, translate("last_name_must_be_min_4_chars"))
          .required(translate("last_name_required")),
        email: yup
          .string()
          .email(translate("email_error_invalid_email"))
          .matches(emailRegex, translate("email_error_invalid_email"))
          .required(translate("email_required")),
        password: yup
          .string()
          .min(6, translate("password_must_be_min_6_chars"))
          .required(translate("password_required")),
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
    mode: "all"
  })

  const userTypeOptions = useMemo(
    () => [
      { value: "buyer", label: translate("user_type_buyer") },
      { value: "seller", label: translate("user_type_seller") },
      { value: "forwarder", label: translate("user_type_forwarder") }
    ],
    [translate]
  )

  return (
    <Stack gap={2}>
      <Box sx={styles.row}>
        <TextInput<SignUpFormData>
          label={translate("first_name")}
          disabled={loading}
          name="firstName"
          autoComplete="given-name"
          placeholder={translate("sign_up_name_placeholder")}
          control={control}
          required
        />
        <TextInput<SignUpFormData>
          label={translate("last_name")}
          disabled={loading}
          name="lastName"
          control={control}
          autoComplete="family-name"
          placeholder={translate("sign_up_last_name_placeholder")}
          required
        />
      </Box>
      <TextInput<SignUpFormData>
        type="email"
        name="email"
        autoComplete="email"
        control={control}
        label={translate("email")}
        placeholder={translate("email")}
        disabled={loading}
        required
      />
      <TextInput<SignUpFormData>
        type="password"
        name="password"
        control={control}
        label={translate("password")}
        placeholder={translate("password")}
        autoComplete="new-password"
        disabled={loading}
        required
      />
      <TextInput<SignUpFormData>
        type="phone"
        name="phone"
        control={control}
        label={translate("phone_number")}
        placeholder={translate("phone_number")}
        disabled={loading}
        required
      />

      <Box pt={4}>
        <Button
          fullWidth
          size="large"
          loading={loading}
          onClick={handleSubmit(onSubmit)}
          disabled={!isValid}
        >
          {translate("sign_up_submit")}
        </Button>
      </Box>
      <Typography textAlign={"center"} sx={{ color: "gray" }}>
        {translate("sign_up_page_term_1")} &nbsp;
        <Box sx={styles.linkColor}>{translate("sign_up_terms_of_service")}</Box>
        &nbsp;{translate("and")}
      </Typography>
      <Typography textAlign={"center"} sx={{ color: "gray" }}>
        &nbsp;
        <Box sx={styles.linkColor}>{translate("sign_up_privacy_policy")}</Box>
        {translate("sign_up_privacy_policy_end")}
      </Typography>
    </Stack>
  )
}
