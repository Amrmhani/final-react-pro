import { Button as MuiButton } from "@mui/material";

const SecondaryButton = ({
  children,
  onClick,
  type = "button",
  fullWidth = false,
  sx = {},
  endIcon,
  disabled = false,
}) => {
  return (
    <MuiButton
      variant="contained"
      onClick={onClick}
      type={type}
      fullWidth={fullWidth}
      sx={{
        backgroundColor: "#FFFFFF",
        color: "#4E45D5",
        boxShadow: "none",
        "&:hover": {
          backgroundColor: "#F5F4FF",
          boxShadow: "none",
        },
        ...sx,
      }}
      endIcon={endIcon}
      disabled={disabled}
    >
      {children}
    </MuiButton>
  );
};

export default SecondaryButton;