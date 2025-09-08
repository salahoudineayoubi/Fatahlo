import Box from "@mui/material/Box"
import Stack from "@mui/material/Stack"
import Typography from "@mui/material/Typography"

import Link from "../../../components/link"
import { useSignupPageContext } from "../../../contexts/page_contexts/public/signup_page_context"
import PublicPageHeader from "../../../layouts/public_layout/sub_components/public_page_header"
import SignupForm from "./sub_components/signup_form"
import styles from "./styles"
import useTranslate from "@hooks/use_translate"

export default function SignupPage() {
  const { onSubmit, loading } = useSignupPageContext()
  const { translate } = useTranslate()

  return (
    <Box sx={styles.container}>
      <Stack gap={1} flex={1}>
        <PublicPageHeader
          title={translate("signup_page_signup")}
          caption={
            <Stack direction={"row"} gap={0.5}>
              <Typography sx={{ color: "gray" }}>
                {translate("signup_page_already_have_an_account")}
              </Typography>
              <Link href="/public/login" sx={styles.createOne}>
                {translate("signup_page_login_here")}
              </Link>
            </Stack>
          }
        />
        <SignupForm onSubmit={onSubmit} loading={!!loading} />
      </Stack>
    </Box>
  )
}
