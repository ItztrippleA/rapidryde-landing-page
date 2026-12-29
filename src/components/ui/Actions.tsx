"use client";

import { useState } from "react";
import AndroidIcon from "@mui/icons-material/Android";
import AppleIcon from "@mui/icons-material/Apple";
import Button, { type ButtonProps } from "@mui/material/Button";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import ListItemIcon from "@mui/material/ListItemIcon";
import Typography from "@mui/material/Typography";
import { useTheme } from "@mui/material/styles";
import NextLink from "next/link";
import { trackDownload } from "@/lib/api";
import { brand } from "@/theme/tokens";

const apps = {
  rider: {
    label: "Rider (customer)",
    android: "https://expo.dev/artifacts/eas/cChSwXtpVIMkbI4E8tOOPokQbuzAJ4Aj3zawdS_v5bc.apk",
    ios: "https://apps.apple.com/ng/app/rapyd-ryd/id6840608000",
  },
  driver: {
    label: "Driver",
    android: "https://expo.dev/artifacts/eas/up8bXuXVNLcL4n3YG4E2ufeqo-6DDf8NmQahxIns6Ls.apk",
    ios: "https://apps.apple.com/ng/app/rapyd-ryd-driver/id6840628757",
  },
} as const;

type AppRole = keyof typeof apps;

export function scrollToBook() {
  const node = document.getElementById("book");
  node?.scrollIntoView({ behavior: "smooth", block: "center" });
}

export function DownloadButton({ size = "medium", fullWidth = false }: { size?: ButtonProps["size"]; fullWidth?: boolean }) {
  const dark = useTheme().palette.mode === "dark";
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  const [role, setRole] = useState<AppRole | null>(null);

  function close() {
    setAnchor(null);
    setRole(null);
  }

  return (
    <>
      <Button
        type="button"
        size={size}
        fullWidth={fullWidth}
        aria-haspopup="menu"
        aria-expanded={Boolean(anchor)}
        onClick={(event) => {
          setRole(null);
          setAnchor(event.currentTarget);
        }}
        sx={{
          bgcolor: dark ? brand.gold : brand.orange,
          color: dark ? brand.black : brand.orangeInk,
          px: 2.4,
          py: size === "large" ? 1.2 : 0.9,
          fontSize: size === "large" ? "1rem" : "0.95rem",
          "&:hover": { bgcolor: dark ? brand.goldDeep : brand.orangeHover },
        }}
      >
        Download app
      </Button>
      <Menu
        anchorEl={anchor}
        open={Boolean(anchor)}
        onClose={close}
        anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
        transformOrigin={{ vertical: "top", horizontal: "left" }}
      >
        {role === null
          ? [
              <MenuItem key="title" disabled>
                <Typography variant="body2" color="text.secondary">
                  Who is the app for?
                </Typography>
              </MenuItem>,
              (Object.keys(apps) as AppRole[]).map((key) => (
                <MenuItem key={key} onClick={() => setRole(key)}>
                  {apps[key].label}
                </MenuItem>
              )),
            ]
          : [
              <MenuItem key="back" onClick={() => setRole(null)}>
                <Typography variant="body2" color="text.secondary">
                  Back · {apps[role].label}
                </Typography>
              </MenuItem>,
              <MenuItem
                key="android"
                component="a"
                href={apps[role].android}
                download
                onClick={() => {
                  trackDownload(role, "android");
                  close();
                }}
              >
                <ListItemIcon>
                  <AndroidIcon fontSize="small" />
                </ListItemIcon>
                Download for Android
              </MenuItem>,
              <MenuItem
                key="ios"
                component="a"
                href={apps[role].ios}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  trackDownload(role, "ios");
                  close();
                }}
              >
                <ListItemIcon>
                  <AppleIcon fontSize="small" />
                </ListItemIcon>
                Open App Store for iPhone
              </MenuItem>,
            ]}
      </Menu>
    </>
  );
}

export function EarnWithRapidButton({ fullWidth = false, appearance = "line" }: { fullWidth?: boolean; appearance?: "line" | "inverse" }) {
  const inverse = appearance === "inverse";
  const dark = useTheme().palette.mode === "dark";
  return (
    <Button
      component={NextLink}
      href="/earn"
      fullWidth={fullWidth}
      sx={{
        bgcolor: inverse ? "transparent" : dark ? "transparent" : brand.lemon,
        color: inverse ? "#F3F4EE" : dark ? brand.gold : brand.black,
        border: "1px solid",
        borderColor: inverse ? "rgba(243,244,238,0.55)" : dark ? brand.gold : brand.lemonDeep,
        px: 2.2,
        py: 0.9,
        "&:hover": {
          bgcolor: inverse ? "rgba(243,244,238,0.12)" : dark ? "rgba(226,182,87,0.12)" : "#C6DE4A",
          borderColor: inverse ? "#F3F4EE" : dark ? brand.gold : brand.lemonDeep,
        },
      }}
    >
      Earn with Rapyd
    </Button>
  );
}

export function NeutralButton({ children, onClick, type = "button", fullWidth = false }: { children: React.ReactNode; onClick?: () => void; type?: "button" | "submit"; fullWidth?: boolean }) {
  return (
    <Button
      type={type}
      fullWidth={fullWidth}
      onClick={onClick}
      sx={{
        bgcolor: "text.primary",
        color: "background.default",
        px: 2.4,
        py: 1.15,
        "&:hover": { bgcolor: "text.primary", opacity: 0.9 },
      }}
    >
      {children}
    </Button>
  );
}

export function SosButton({ onClick }: { onClick: () => void }) {
  const dark = useTheme().palette.mode === "dark";
  return (
    <Button
      onClick={onClick}
      aria-label="Emergency SOS"
      sx={{
        bgcolor: dark ? brand.gold : brand.orange,
        color: dark ? brand.black : brand.orangeInk,
        px: 2,
        "&:hover": { bgcolor: dark ? brand.goldDeep : brand.orangeHover },
      }}
    >
      SOS
    </Button>
  );
}
