import React from "react"
import { useQuery } from "@apollo/client"
import { useParams } from "react-router-dom"
import { GET_CJ_PRODUCT_COMMENTS } from "../../../../../api/apollo/endpoints/cj/products"
import { Box, Typography, Avatar, CircularProgress, List, ListItem, ListItemAvatar, ListItemText, Rating, Stack } from "@mui/material"

const CustomerReviewsTab: React.FC = () => {
  const { id } = useParams<{ id: string }>()
  const { data, loading, error } = useQuery(GET_CJ_PRODUCT_COMMENTS, {
    variables: { pid: id, pageNum: 1, pageSize: 10 },
    skip: !id,
  })

  if (loading) return (
    <Box sx={{ display: "flex", justifyContent: "center", py: 4 }}>
      <CircularProgress />
    </Box>
  )
  if (error) return (
    <Box sx={{ color: "error.main", py: 2 }}>
      Erreur lors du chargement des avis.
    </Box>
  )

  const comments = data?.cjProductComments?.data?.list || []

  return (
    <Box>
      <Typography variant="h6" fontWeight={700} mb={2}>
        Customer Reviews
      </Typography>
      {comments.length === 0 ? (
        <Typography>Aucun avis pour ce produit.</Typography>
      ) : (
        <List>
          {comments.map((c: any) => (
            <ListItem key={c.commentId} alignItems="flex-start" sx={{ mb: 2, px: 0 }}>
              <ListItemAvatar>
                <Avatar src={c.flagIconUrl} alt={c.countryCode}>
                  {c.commentUser?.[0] || "?"}
                </Avatar>
              </ListItemAvatar>
              <ListItemText
                primary={
                  <Stack direction="row" alignItems="center" spacing={1}>
                    <Typography fontWeight={600}>{c.commentUser}</Typography>
                    <Typography variant="caption" color="text.secondary">
                      ({c.countryCode})
                    </Typography>
                    <Typography variant="caption" color="text.secondary" sx={{ ml: 1 }}>
                      {c.commentDate}
                    </Typography>
                  </Stack>
                }
                secondary={
                  <Box>
                    <Rating value={c.score} readOnly size="small" max={5} />
                    <Typography sx={{ mt: 0.5 }}>{c.comment}</Typography>
                    {c.commentUrls && c.commentUrls.length > 0 && (
                      <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
                        {c.commentUrls.map((url: string, i: number) => (
                          <Box
                            key={i}
                            component="img"
                            src={url}
                            alt="comment"
                            sx={{
                              width: 60,
                              height: 60,
                              objectFit: "cover",
                              borderRadius: 2,
                              border: "1px solid #eee",
                            }}
                          />
                        ))}
                      </Stack>
                    )}
                  </Box>
                }
              />
            </ListItem>
          ))}
        </List>
      )}
    </Box>
  )
}

export default CustomerReviewsTab