import React from "react"
import Contact from "./sub_components/contact"
import { Box } from "@mui/material"
import Delivery from "./sub_components/delivery"
import Payment from "./sub_components/ payment"
import Wrapper from "@components/wrapper"

function Informations() {
  return (
    <Wrapper>
      <Box>
        <Contact/>
        <Delivery/>
        <Payment/>
        <Box sx={{ mt: 4 }}>
          <Box sx={{ mb: 3, fontSize: 24, fontWeight: 400, color: 'text.primary' }}>
            By clicking on "Pay now" you agree to Brookstone's{' '}
            <a href="#" style={{ textDecoration: 'underline', color: 'inherit' }}>Terms of Use</a>
            {' '}and acknowledge having read the{' '}
            <a href="#" style={{ textDecoration: 'underline', color: 'inherit' }}>Privacy Policy</a>
          </Box>
          <Box>
            <button
              style={{
                width: '100%',
                background: '#000',
                color: '#fff',
                border: 'none',
                borderRadius: 10,
                padding: '24px 0',
                fontSize: 20,
                fontWeight: 400,
                cursor: 'pointer',
                marginBottom: 16
              }}
            >
              Pay now
            </button>
          </Box>
        </Box>
      </Box>
    </Wrapper>
  )
}
export default Informations
