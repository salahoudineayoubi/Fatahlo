// import React from "react";
// import { Button, CircularProgress, Alert } from "@mui/material";
// import { useMutation, gql } from "@apollo/client";



// interface AddToCartButtonProps {
//   cjOrderId: string;
// }

// const AddToCartButton: React.FC<AddToCartButtonProps> = ({ cjOrderId }) => {
//   const [addToCart, { data, loading, error }] = useMutation(ADD_CJ_ORDER_TO_CART);

//     // const handleClick = async () => {
//     //     await addToCart({ variables: { cjOrderIdList: [cjOrderId] } });
//     // };

//   return (
//     <>
//       <Button
//         variant="contained"
//         color="primary"
//         size="small"
//         onClick={handleClick}
//         disabled={loading}
//       >
//         {loading ? <CircularProgress size={18} /> : "Add to CJ Cart"}
//       </Button>
//       {data?.addCJOrderToCart?.success && (
//         <Alert severity="success" sx={{ mt: 1 }}>
//           Added to CJ Cart!
//         </Alert>
//       )}
//       {error && (
//         <Alert severity="error" sx={{ mt: 1 }}>
//           {error.message}
//         </Alert>
//       )}
//       {data?.addCJOrderToCart && !data.addCJOrderToCart.success && (
//         <Alert severity="warning" sx={{ mt: 1 }}>
//           {data.addCJOrderToCart.message}
//         </Alert>
//       )}
//     </>
//   );
// };

// export default AddToCartButton;