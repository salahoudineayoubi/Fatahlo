import { yupResolver } from "@hookform/resolvers/yup"
import Box from "@mui/material/Box"
import { useMemo } from "react"
import * as yup from "yup"

import Button from "@components/button"
import TextInput from "@components/text_input"
import { emailRegex } from "@constants/validation"
import useControlledForm from "@hooks/use_controlled_form"
import useTranslate from "@hooks/use_translate"

import { Stack } from "@mui/material"

export type RecoveryFormData = {
  email: string
}

export default function RecoveryForm({
  onSubmit,
  loading
}: {
  onSubmit: (data: RecoveryFormData) => void | Promise<void>
  loading?: boolean
}) {
  const { translate } = useTranslate()

  const schema = useMemo(
    () =>
      yup
        .object({
          email: yup
            .string()
            .email(translate("email_error_invalid_email"))
            .matches(emailRegex, translate("email_error_invalid_email"))
            .required(translate("email_required"))
        })
        .required(),
    [translate]
  )

  const {
    control,
    handleSubmit,
    formState: { isValid }
  } = useControlledForm<RecoveryFormData>(
    {
      resolver: yupResolver(schema),
      mode: "all"
    },
    false
  )

  return (
    <Stack gap={2}>
      <Box pt={2}>
        <TextInput<RecoveryFormData>
          type="email"
          name="email"
          autoComplete="email"
          control={control}
          label={translate("email")}
          placeholder={translate("email")}
          disabled={loading}
          required
        />
      </Box>

      <Box pt={4}>
        <Button
          fullWidth
          size="large"
          loading={loading}
          onClick={handleSubmit(onSubmit)}
          disabled={!isValid}
        >
          {translate("recovery_page_submit")}
        </Button>
      </Box>
    </Stack>
  )
}
