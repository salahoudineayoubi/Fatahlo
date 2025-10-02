import React from "react"
import { Box } from "@mui/material"
import BannerSlider from "@components/banners"
import { useQuery } from "@apollo/client"
import { GET_COLLECTIONS } from "../../../api/apollo/endpoints/collections"

const HomeBanner: React.FC = () => {
  const { data, loading } = useQuery(GET_COLLECTIONS)

  if (loading) return null

  const banners = data?.collections?.map((col: any) => ({
    id: col.id,
    image: col.image,
    title: col.name,
    link: `/collections/${col.id}`,
  })) || []

  return (
    <Box sx={{ width: "100%", mb: 2, overflow: "hidden" }}>
      <BannerSlider banners={banners} />
    </Box>
  )
}

export default HomeBanner