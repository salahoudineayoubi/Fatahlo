import React, { useState } from "react";
import { IconButton, Badge, Menu, Box } from "@mui/material";
import { ShoppingCart } from "@mui/icons-material";
import { useNavigate, Link as RouterLink } from "react-router-dom";

interface CartProps {
  count?: number;
  onClick?: () => void;
}

const Cart: React.FC<CartProps> = ({ count = 0, onClick }) => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const navigate = useNavigate();

  const handleMouseEnter = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMouseLeave = () => {
    setAnchorEl(null);
  };

  const handleGoToCart = () => {
    navigate("/customer/cart");
    setAnchorEl(null);
  };

  // Prépare la logique pour l'API ici plus tard

  return (
    <Box
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      sx={{ display: "inline-block" }}
    >
      <IconButton color="inherit">
        <Badge badgeContent={count} color="primary">
          <ShoppingCart />
        </Badge>
      </IconButton>
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMouseLeave}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        transformOrigin={{ vertical: "top", horizontal: "right" }}
        MenuListProps={{
          onMouseLeave: handleMouseLeave,
          sx: { minWidth: 320, p: 2 },
        }}
        PaperProps={{
          sx: {
            p: 2,
            borderRadius: 2,
            boxShadow: 3,
          },
        }}
      >
        {/* Ici tu pourras afficher les données du panier via l'API */}
        <Box sx={{ display: "flex", justifyContent: "center", mt: 2 }}>
          <Box
            component={RouterLink}
            to="/customer/cart"
            sx={{
              color: "primary.main",
              fontWeight: 600,
              textDecoration: "underline",
              cursor: "pointer",
              fontSize: 16,
            }}
            onClick={() => setAnchorEl(null)}
          >
            Accéder au panier
          </Box>
        </Box>
      </Menu>
    </Box>
  );
};

export default Cart;
