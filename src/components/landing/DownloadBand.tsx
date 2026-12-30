"use client";

import AndroidIcon from "@mui/icons-material/Android";
import AppleIcon from "@mui/icons-material/Apple";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { useTheme } from "@mui/material/styles";
import { brand } from "@/theme/tokens";
import { trackDownload } from "@/lib/api";
import { Reveal, SectionHeadline, SectionKicker } from "./motion";

const apps = [
  {
    id: "rider",
    name: "Rapyd Ryd",
    label: "For riders",
    body: "Book a ride, see the price first and follow your driver on the map.",
    android: "https://expo.dev/artifacts/eas/j7aLwYfIJENWR-QkUaC41jC4UVWM6ROQ-MtMMtUuNnE.apk",
    ios: "https://apps.apple.com/ng/app/rapyd-ryd/id6840608000",
  },
  {
    id: "driver",
    name: "Rapyd Ryd Driver",
    label: "For drivers",
    body: "Pick a plan, go online and see the fare before you accept.",
    android: "https://expo.dev/artifacts/eas/up8bXuXVNLcL4n3YG4E2ufeqo-6DDf8NmQahxIns6Ls.apk",
    ios: "https://apps.apple.com/ng/app/rapyd-ryd-driver/id6840628757",
  },
];

export function DownloadBand() {
  const dark = useTheme().palette.mode === "dark";
  return (
    <Box
      id="download"
      component="section"
      sx={{
        maxWidth: 1180,
        mx: "auto",
        px: { xs: 2, md: 3 },
        pt: { xs: 10, md: 14 },
        scrollMarginTop: 80,
      }}
    >
      <Reveal>
        <SectionKicker>Download</SectionKicker>
        <SectionHeadline type lines={["Get the app"]} />
        <Typography color="text.secondary" sx={{ mt: 1.8, maxWidth: 540, lineHeight: 1.55 }}>
          Download for Android or open the App Store for iPhone. Pick the rider app or the driver app.
        </Typography>
      </Reveal>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
          gap: 3,
          mt: { xs: 4, md: 5 },
        }}
      >
        {apps.map((app, index) => (
          <Reveal key={app.id} delay={index * 0.06} y={16}>
            <Box
              sx={{
                height: "100%",
                p: { xs: 2.6, md: 3.2 },
                border: "1px solid",
                borderColor: "divider",
                bgcolor: "background.paper",
              }}
            >
              <Typography
                sx={{
                  fontSize: 12,
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  fontWeight: 700,
                  color: "text.secondary",
                }}
              >
                {app.label}
              </Typography>
              <Typography variant="h3" sx={{ mt: 1.2 }}>
                {app.name}
              </Typography>
              <Typography color="text.secondary" sx={{ mt: 1, lineHeight: 1.55 }}>
                {app.body}
              </Typography>
              <Box sx={{ display: "flex", gap: 1.5, mt: 3, flexWrap: "wrap" }}>
                <Button
                  component="a"
                  href={app.android}
                  download
                  onClick={() => trackDownload(app.id as "driver" | "rider", "android")}
                  startIcon={<AndroidIcon />}
                  sx={{
                    bgcolor: dark ? brand.gold : brand.orange,
                    color: dark ? brand.black : brand.orangeInk,
                    px: 2.2,
                    py: 1,
                    "&:hover": { bgcolor: dark ? brand.goldDeep : brand.orangeHover },
                  }}
                >
                  Download for Android
                </Button>
                <Button
                  component="a"
                  href={app.ios}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackDownload(app.id as "driver" | "rider", "ios")}
                  startIcon={<AppleIcon />}
                  sx={{
                    border: "1px solid",
                    borderColor: "divider",
                    color: "text.primary",
                    px: 2.2,
                    py: 1,
                  }}
                >
                  Get on the App Store
                </Button>
              </Box>
            </Box>
          </Reveal>
        ))}
      </Box>
    </Box>
  );
}
