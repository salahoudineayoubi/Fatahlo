import { ButtonProps } from "@mui/material/Button"
import Btn from "@mui/material/Button"
import { SxProps, Theme } from "@mui/material"

export default function Button(
  props: ButtonProps & { target?: string; rel?: string }
) {
  const { target, rel, ...rest } = props;

  return (
    <Btn
      variant="contained"
      loading={props?.loading}
      loadingPosition={props?.loadingPosition || "center"}
      {...rest}
      {...(target ? { target } : {})}
      {...(rel ? { rel } : {})}
      sx={
        ((theme: Theme) => {
          let backgroundColor: string = theme.palette.primary?.main || "#FFE066";

          if (props?.color && props?.color !== "inherit") {
            if (
              Object.prototype.hasOwnProperty.call(theme.palette, props.color) &&
              theme.palette[props.color]?.main
            ) {
              backgroundColor = theme.palette[props.color].main;
            } else {
              backgroundColor = "#FFE066";
            }
          } else if (!props?.color) {
            backgroundColor = "#FFE066";
          }

          return {
            "&.Mui-disabled": {
              backgroundColor,
              opacity: 0.5,
              color: [
                theme.palette.primary.main,
                theme.palette.error.main
              ].includes(backgroundColor)
                ? "white"
                : "none"
            },
            boxShadow: "none",
            color: "white",
            whiteSpace: "nowrap",
            display: props?.loading ? "flex" : "inline-block",
            width: props?.fullWidth ? "100%" : undefined,
            overflow: "hidden",
            alignSelf: "center",
            "& .MuiButton-label": {
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
              overflow: "hidden",
              display: "block"
            },
            backgroundColor,
            ...props?.sx
          }
        }) as unknown as SxProps
      }
    />
  )
}