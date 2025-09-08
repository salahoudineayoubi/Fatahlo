import Box from "@mui/material/Box"
import Typography from "@mui/material/Typography"
import { SxProps } from "@mui/material"
import styles from "./styles"

export default function Card({
  image,
  title,
  subtitle,
  sx
}: {
  image?: string
  title: string
  subtitle: string
  sx?: SxProps
}) {
  return (
    <Box
      sx={{
        ...styles.cardContainer,
        ...sx
      }}
    >
      <Box component="img" src={image} alt={title} sx={styles.imageStyle} />
      <Typography variant="h6" sx={styles.titleStyle}>
        {title}
      </Typography>
      <Typography variant="body2" sx={styles.subtitleStyle}>
        {subtitle}
      </Typography>
    </Box>
  )
}
