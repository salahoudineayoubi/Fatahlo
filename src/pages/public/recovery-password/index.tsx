import Box from "@mui/material/Box"
import Stack from "@mui/material/Stack"
import Typography from "@mui/material/Typography"

import Link from "@components/link"
import { useRecoveryPageContext } from "@contexts/page_contexts/public/recovery_page_context"
import PublicPageHeader from "@layouts/public_layout/sub_components/public_page_header"
import RecoveryForm from "./sub_components/recovery_form"

import styles from "./styles"
import useTranslate from "@hooks/use_translate"

export default function RecoveryPage() {
  const { onSubmit, loading } = useRecoveryPageContext()

  const { translate } = useTranslate()
  return (
    <Box sx={styles.container}>
      <Stack gap={1} flex={1}>
        <PublicPageHeader
          title={translate("recovery_page_title")}
          caption={
            <Stack direction={"row"} gap={0.5}>
              <Typography sx={{ color: "gray" }}>
                {translate("recovery_page_already_have_an_account")}
              </Typography>
              <Link href="/public/login" sx={styles.createOne}>
                {translate("recovery_page_login_here")}
              </Link>
            </Stack>
          }
        />
        <RecoveryForm onSubmit={onSubmit} loading={!!loading} />
      </Stack>
    </Box>
  )
}
