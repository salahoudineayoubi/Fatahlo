import Divider from "@mui/material/Divider"
import Typography from "@mui/material/Typography"

export default function PublicPageHeader({
  title,
  caption
}: {
  title: string
  caption: React.ReactNode
}) {
  return (
    <>
      <Typography variant="h6" fontWeight={"bold"}>
        {title}
      </Typography>
      {caption}
      <Divider />
    </>
  )
}
