import * as React from "react"

import Breadcrumbs from "@mui/material/Breadcrumbs"
import Link from "@mui/material/Link"

export default function Breadcrumb({
  links
}: {
  links: {
    label: string
    href: string
  }[]
}) {
  return (
    <div role="presentation">
      <Breadcrumbs separator="›" aria-label="breadcrumb">
        {links?.map((item, index) => (
          <Link
            sx={{
              color: links.length - 1 === index ? "text.primary" : "inherit"
            }}
            underline="hover"
            color="inherit"
            href={item.href}
          >
            {item.label}
          </Link>
        ))}
      </Breadcrumbs>
    </div>
  )
}
