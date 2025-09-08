import Box from "@mui/material/Box"
import { useEffect, useRef, useState } from "react"

import Button from "@components/button"
import useTranslate from "@hooks/use_translate"

import { Stack, Typography } from "@mui/material"
import styles from "./styles"
import { PRIMARY } from "@constants/colors"

export type VerifyFormData = {
  code: string
}

export default function VerifyForm({
  onSubmit,
  loading
}: {
  onSubmit: (data: VerifyFormData) => void | Promise<void>
  loading?: boolean
}) {
  const { translate } = useTranslate()
  const [otp, setOtp] = useState(Array(6).fill(""))
  const inputsRef = useRef<Array<HTMLInputElement | null>>([])

  const handleChange = (index: number, value: string) => {
    if (!/^\d?$/.test(value)) return
    const newOtp = [...otp]
    newOtp[index] = value
    setOtp(newOtp)

    if (value && index < 5) {
      inputsRef.current[index + 1]?.focus()
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      const newOtp = [...otp]
      newOtp[index - 1] = ""
      setOtp(newOtp)
      inputsRef.current[index - 1]?.focus()
      e.preventDefault()
    }
  }

  const handleSubmit = () => {
    const fullCode = otp.join("")
    if (fullCode.length === 6) {
      onSubmit({ code: fullCode })
    }
  }

  const handleResendCode = () => {
    console.log("Resend code requested")
  }

  useEffect(() => {
    inputsRef.current[0]?.focus()
  }, [])

  return (
    <Stack gap={2}>
      <Box pt={4} display="flex" justifyContent="center" gap={1}>
        {otp.map((value, index) => (
          <input
            key={index}
            ref={(el) => {
              inputsRef.current[index] = el
            }}
            type="text"
            maxLength={1}
            value={value}
            onChange={(e) => handleChange(index, e.target.value)}
            onKeyDown={(e) => handleKeyDown(e, index)}
            disabled={loading}
            style={{
              width: "3rem",
              height: "3rem",
              textAlign: "center",
              fontSize: "1.5rem",
              borderRadius: "8px",
              border: "1px solid #ccc"
            }}
          />
        ))}
      </Box>

      <Box pt={4}>
        <Button
          fullWidth
          size="large"
          loading={loading}
          onClick={handleSubmit}
          disabled={otp.join("").length !== 6}
        >
          {translate("verify_page_submit")}
        </Button>
      </Box>
      <Box pt={2} textAlign="center">
        <Typography sx={styles.resendCode}>
          {translate("verify_page_didnt_receive_code")}{" "}
          <span
            onClick={handleResendCode}
            style={{ color: PRIMARY, cursor: "pointer", fontWeight: 500 }}
          >
            {translate("verify_page_request_again")}
          </span>
        </Typography>
      </Box>
    </Stack>
  )
}
