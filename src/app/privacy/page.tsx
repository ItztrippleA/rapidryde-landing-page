import type { Metadata } from "next";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import NextLink from "next/link";
import { PRIVACY_EFFECTIVE, PRIVACY_ENTITY, privacySections, type PolicyBlock } from "@/data/privacy";

export const metadata: Metadata = {
  title: "Privacy policy",
  description:
    "How RapydRyd Innovations Limited collects, uses, shares and protects your personal data across the rider app, driver app and website, under the Nigeria Data Protection Act 2023.",
};

export default function PrivacyPage() {
  return (
    <Box sx={{ maxWidth: 1180, mx: "auto", px: { xs: 2, md: 3 }, pt: { xs: 4, md: 7 }, pb: { xs: 6, md: 10 } }}>
      <Box sx={{ maxWidth: 760 }}>
        <Typography sx={{ letterSpacing: "0.14em", textTransform: "uppercase", fontSize: 12, fontWeight: 700, color: "text.secondary" }}>
          Legal
        </Typography>
        <Typography variant="h1" sx={{ mt: 1.2 }}>
          Privacy policy
        </Typography>
        <Typography color="text.secondary" sx={{ mt: 2, fontSize: "1.05rem" }}>
          How we collect, use, share and protect personal data across the RapydRyd rider app, driver app and website.
        </Typography>
        <Box sx={{ mt: 2.5, display: "flex", flexWrap: "wrap", gap: 1 }}>
          <Typography sx={{ fontSize: "0.86rem", fontWeight: 650, px: 1.4, py: 0.6, borderRadius: 999, bgcolor: "background.paper", border: "1px solid", borderColor: "divider" }}>
            Effective {PRIVACY_EFFECTIVE}
          </Typography>
          <Typography sx={{ fontSize: "0.86rem", fontWeight: 650, px: 1.4, py: 0.6, borderRadius: 999, bgcolor: "background.paper", border: "1px solid", borderColor: "divider" }}>
            {PRIVACY_ENTITY}
          </Typography>
        </Box>
      </Box>

      <Box
        sx={{
          mt: { xs: 5, md: 7 },
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "220px minmax(0, 1fr)" },
          gap: { xs: 4, md: 6 },
          alignItems: "start",
        }}
      >
        <Box component="nav" aria-label="Policy contents" sx={{ display: { xs: "none", md: "block" }, position: "sticky", top: 96 }}>
          <Typography sx={{ letterSpacing: "0.14em", textTransform: "uppercase", fontSize: 11, fontWeight: 700, color: "text.secondary" }}>
            Contents
          </Typography>
          <Box component="ol" sx={{ listStyle: "none", m: 0, mt: 1.5, p: 0, display: "grid", gap: 0.9, borderLeft: "1px solid", borderColor: "divider", pl: 2 }}>
            {privacySections.map((section) => (
              <Typography
                key={section.id}
                component="li"
                sx={{ fontSize: "0.9rem", color: "text.secondary", "& a": { color: "inherit", textDecoration: "none" }, "& a:hover": { color: "text.primary" } }}
              >
                <NextLink href={`#${section.id}`}>
                  <Box component="span" sx={{ fontWeight: 700, mr: 0.8, fontSize: "0.78rem", color: "text.secondary" }}>
                    {section.number}
                  </Box>
                  {section.title}
                </NextLink>
              </Typography>
            ))}
          </Box>
        </Box>

        <Box>
          {privacySections.map((section) => (
            <Box key={section.id} component="section" id={section.id} sx={{ scrollMarginTop: 96, "& + &": { mt: { xs: 5, md: 6 } } }}>
              <Typography variant="h3" component="h2" sx={{ display: "flex", gap: 1.5, alignItems: "baseline" }}>
                <Box component="span" sx={{ fontSize: "0.8rem", fontWeight: 700, letterSpacing: "0.06em", color: "text.secondary", flex: "none" }}>
                  {section.number}
                </Box>
                {section.title}
              </Typography>
              <Box sx={{ mt: 1.5 }}>
                {section.blocks.map((block, index) => (
                  <BlockView key={index} block={block} />
                ))}
              </Box>
            </Box>
          ))}

          <Box sx={{ mt: { xs: 5, md: 6 }, pt: 3, borderTop: "1px solid", borderColor: "divider" }}>
            <Typography variant="h4">Contact us</Typography>
            <Typography component="div" color="text.secondary" sx={{ mt: 1 }}>
              {PRIVACY_ENTITY}
              <br />
              No. 1, MKK Plaza, Oladipo Diya Street, Gudu District, FCT, Nigeria
              <br />
              Email:{" "}
              <Box component="a" href="mailto:support@rapydryd.com" sx={{ color: "text.primary", textDecoration: "underline", textUnderlineOffset: "3px" }}>
                support@rapydryd.com
              </Box>
              <br />
              Website:{" "}
              <Box component="a" href="https://www.rapydryd.com" sx={{ color: "text.primary", textDecoration: "underline", textUnderlineOffset: "3px" }}>
                www.rapydryd.com
              </Box>
            </Typography>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

function BlockView({ block }: { block: PolicyBlock }) {
  switch (block.kind) {
    case "p":
      return (
        <Typography color="text.secondary" sx={{ mt: 1.8, maxWidth: 760, "&:first-of-type": { mt: 0 } }}>
          {block.lead ? (
            <Box component="strong" sx={{ color: "text.primary", fontWeight: 700 }}>
              {block.lead}{" "}
            </Box>
          ) : null}
          {block.text}
        </Typography>
      );

    case "sub":
      return (
        <Typography variant="h4" component="h3" sx={{ mt: 3.2, mb: 0.4 }}>
          {block.title}
        </Typography>
      );

    case "list":
      return (
        <Box component="ul" sx={{ mt: 1.2, mb: 0, pl: 2.4, display: "grid", gap: 1, "& li::marker": { color: "text.secondary" } }}>
          {block.items.map((item) => (
            <Typography key={item} component="li" color="text.secondary" sx={{ maxWidth: 760 }}>
              {item}
            </Typography>
          ))}
        </Box>
      );

    case "defs":
      return (
        <Box sx={{ mt: 1.6, display: "grid", gap: 2 }}>
          {block.items.map((item) => (
            <Box key={item.term} sx={{ maxWidth: 760 }}>
              <Typography sx={{ fontWeight: 700 }}>{item.term}</Typography>
              <Typography color="text.secondary" sx={{ mt: 0.4 }}>
                {item.text}
              </Typography>
            </Box>
          ))}
        </Box>
      );

    case "table":
      return (
        <Box sx={{ mt: 2.4, border: "1px solid", borderColor: "divider", borderRadius: "18px", overflow: "hidden", bgcolor: "background.paper", maxWidth: 820 }}>
          <Box
            sx={{
              display: { xs: "none", md: "grid" },
              gridTemplateColumns: `repeat(${block.columns.length}, minmax(0, 1fr))`,
              gap: 2,
              px: 2.4,
              py: 1.6,
              bgcolor: "background.default",
              borderBottom: "1px solid",
              borderColor: "divider",
            }}
          >
            {block.columns.map((column) => (
              <Typography key={column} sx={{ fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", fontWeight: 700, color: "text.secondary" }}>
                {column}
              </Typography>
            ))}
          </Box>
          {block.rows.map((row, rowIndex) => (
            <Box
              key={row[0]}
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", md: `repeat(${block.columns.length}, minmax(0, 1fr))` },
                gap: { xs: 1, md: 2 },
                px: 2.4,
                py: { xs: 2, md: 1.8 },
                borderTop: rowIndex === 0 ? "none" : "1px solid",
                borderColor: "divider",
              }}
            >
              {row.map((cell, cellIndex) => (
                <Box key={block.columns[cellIndex]}>
                  {cellIndex > 0 ? (
                    <Typography sx={{ display: { xs: "block", md: "none" }, fontSize: 10.5, letterSpacing: "0.12em", textTransform: "uppercase", fontWeight: 700, color: "text.secondary", mb: 0.3 }}>
                      {block.columns[cellIndex]}
                    </Typography>
                  ) : null}
                  <Typography
                    sx={{
                      fontSize: "0.94rem",
                      lineHeight: 1.5,
                      fontWeight: cellIndex === 0 ? 650 : 400,
                      color: cellIndex === 0 ? "text.primary" : "text.secondary",
                    }}
                  >
                    {cell}
                  </Typography>
                </Box>
              ))}
            </Box>
          ))}
        </Box>
      );
  }
}
