import Box from "@mui/material/Box"
import Stack from "@mui/material/Stack"

import { useVerifyPageContext } from "@contexts/page_contexts/public/verify_page_context"
import PublicPageHeader from "@layouts/public_layout/sub_components/public_page_header"
import VerifyForm from "./sub_components/verify_form"

import styles from "./styles"
import useTranslate from "@hooks/use_translate"
import { Typography } from "@mui/material"

export default function VerifyPage() {
  const { onSubmit, loading } = useVerifyPageContext()
  const { translate } = useTranslate()

  return (
    <Box sx={styles.container}>
      <Stack gap={1} flex={1}>
        <PublicPageHeader
          title={translate("verify_page_submit")}
          caption={
            <Stack direction={"row"} gap={0.5}>
              <Typography sx={{ color: "gray" }}>
                {translate("verify_page_title")}
              </Typography>
            </Stack>
          }
        />
        <VerifyForm onSubmit={onSubmit} loading={!!loading} />
      </Stack>
    </Box>
  )
}
