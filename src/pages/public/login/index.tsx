import Box from "@mui/material/Box"
import Stack from "@mui/material/Stack"
import Typography from "@mui/material/Typography"

import Link from "../../../components/link"
import { useLoginPageContext } from "../../../contexts/page_contexts/public/login_page_context"
import PublicPageHeader from "../../../layouts/public_layout/sub_components/public_page_header"
import LoginForm from "./sub_components/login_form"

import styles from "./styles"
import useTranslate from "@hooks/use_translate"

export default function LoginPage() {
  const { onSubmit, loading } = useLoginPageContext()

  const { translate } = useTranslate()
  return (
    <Box sx={styles.container}>
      <Stack gap={1} flex={1}>
        <PublicPageHeader
          title={translate("login_page_login")}
          caption={
            <Stack direction={"row"} gap={0.5}>
              <Typography sx={{ color: "gray" }}>
                {translate("login_page_dont_have_account")}
              </Typography>
              <Link href="/public/signup" sx={styles.createOne}>
                {translate("login_page_create_one")}
              </Link>
            </Stack>
          }
        />
        <LoginForm onSubmit={onSubmit} loading={!!loading} />
      </Stack>
    </Box>
  )
}
