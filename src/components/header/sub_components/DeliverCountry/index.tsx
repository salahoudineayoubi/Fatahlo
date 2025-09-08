// import React, { useState, useRef } from "react"
// import {
//   Autocomplete,
//   Box,
//   ClickAwayListener,
//   MenuItem,
//   Paper,
//   Popover,
//   Select,
//   TextField,
//   Typography
// } from "@mui/material"
// import KeyboardArrowDownOutlined from "@mui/icons-material/KeyboardArrowDownOutlined"
// import styles from "./styles"
// import Button from "@components/button"
// import { PRIMARY } from "@constants/colors"
// import useTranslate from "@hooks/use_translate"
// import { countries, countryOptions } from "@constants/deliverCountry"

// type Props = {
//   selectedCountry: string
//   setSelectedCountry: (code: string) => void
// }

// const DeliverCountry: React.FC<Props> = ({
//   selectedCountry,
//   setSelectedCountry
// }) => {
//   const anchorRef = useRef(null)
//   const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null)

//   const { translate } = useTranslate()

//   const handleMouseEnter = (event: React.MouseEvent<HTMLElement>) => {
//     setAnchorEl(event.currentTarget)
//   }

//   const handleClose = () => {
//     setAnchorEl(null)
//   }

//   return (
//     <Box ref={anchorRef} sx={styles.container}>
//       <Typography variant="body2">{translate("deliver_to")}: </Typography>
//       <Box sx={styles.countryButton} onClick={handleMouseEnter}>
//         <Box sx={{ display: "flex", gap: 1 }}>
//           <Typography>{selectedCountry}</Typography>
//           <Box mt={0.6}>
//             <img
//               loading="lazy"
//               width="20"
//               srcSet={`https://flagcdn.com/w40/${countries
//                 .find((c) => c.code === selectedCountry)
//                 ?.code.toLowerCase()}.png 2x`}
//               src={`https://flagcdn.com/w20/${countries
//                 .find((c) => c.code === selectedCountry)
//                 ?.code.toLowerCase()}.png`}
//               alt=""
//             />
//           </Box>
//         </Box>
//         <Box mt={0.1}>
//           <KeyboardArrowDownOutlined color="disabled" fontSize="small" />
//         </Box>
//       </Box>

//       <Popover
//         open={!!anchorEl}
//         anchorEl={anchorEl}
//         onClose={handleClose}
//         anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
//         transformOrigin={{ vertical: "top", horizontal: "center" }}
//         sx={{ mt: 1 }}
//       >
//         <Paper elevation={3} sx={styles.popup}>
//           <Autocomplete
//             id="country-select-demo"
//             options={countries}
//             autoHighlight
//             getOptionLabel={(option) => option.label}
//             defaultValue={
//               countries.find((c) => c.code === selectedCountry) || null
//             }
//             onChange={(event, newValue) => {
//               if (newValue) {
//                 setSelectedCountry(newValue.code)
//               }
//             }}
//             renderOption={(props, option) => {
//               const { key, ...optionProps } = props
//               return (
//                 <Box
//                   key={key}
//                   component="li"
//                   sx={{ "& > img": { mr: 2, flexShrink: 0 } }}
//                   {...optionProps}
//                 >
//                   <img
//                     loading="lazy"
//                     width="20"
//                     srcSet={`https://flagcdn.com/w40/${option.code.toLowerCase()}.png 2x`}
//                     src={`https://flagcdn.com/w20/${option.code.toLowerCase()}.png`}
//                     alt=""
//                   />
//                   {/* {option.label} ({option.code}) +{option.phone} */}
//                   {option.label}
//                 </Box>
//               )
//             }}
//             renderInput={(params: any) => (
//               <TextField
//                 {...params}
//                 label={translate("shipping_location")}
//                 slotProps={{
//                   htmlInput: {
//                     ...params.inputProps,
//                     autoComplete: "new-password"
//                   }
//                 }}
//               />
//             )}
//           />
//         </Paper>
//       </Popover>
//     </Box>
//   )
// }

// export default DeliverCountry
