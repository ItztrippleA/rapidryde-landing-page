import type { Metadata } from "next";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import NextLink from "next/link";
import { TERMS_EFFECTIVE, TERMS_ENTITY, termsNotice, termsSections } from "@/data/terms";
import type { PolicyBlock } from "@/data/privacy";

export const metadata: Metadata = {
  title: "Terms and conditions",
  description:
    "The terms and conditions that govern access to and use of the RapydRyd rider app, driver app and website, operated by RapydRyd Innovations Limited (RC No. 10009861).",
};

export default function TermsPage() {
  return (
    <Box sx={{ maxWidth: 1180, mx: "auto", px: { xs: 2, md: 3 }, pt: { xs: 4, md: 7 }, pb: { xs: 6, md: 10 } }}>
      <Box sx={{ maxWidth: 760 }}>
        <Typography sx={{ letterSpacing: "0.14em", textTransform: "uppercase", fontSize: 12, fontWeight: 700, color: "text.secondary" }}>
          Legal
        </Typography>
        <Typography variant="h1" sx={{ mt: 1.2 }}>
          Terms and conditions
        </Typography>
        <Typography color="text.secondary" sx={{ mt: 2, fontSize: "1.05rem" }}>
          The terms that govern access to and use of the RapydRyd platform.
        </Typography>
        <Box sx={{ mt: 2.5, display: "flex", flexWrap: "wrap", gap: 1 }}>
          <Typography sx={{ fontSize: "0.86rem", fontWeight: 650, px: 1.4, py: 0.6, borderRadius: 999, bgcolor: "background.paper", border: "1px solid", borderColor: "divider" }}>
            Effective {TERMS_EFFECTIVE}
          </Typography>
          <Typography sx={{ fontSize: "0.86rem", fontWeight: 650, px: 1.4, py: 0.6, borderRadius: 999, bgcolor: "background.paper", border: "1px solid", borderColor: "divider" }}>
            {TERMS_ENTITY}
          </Typography>
        </Box>

        <Box sx={{ mt: 3, p: { xs: 2, md: 2.5 }, borderRadius: "18px", border: "1px solid", borderColor: "divider", bgcolor: "background.paper" }}>
          <Typography sx={{ fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", fontWeight: 700, color: "text.secondary" }}>
            Important notice
          </Typography>
          <Typography sx={{ mt: 1, fontSize: "0.95rem", fontWeight: 650 }}>{termsNotice}</Typography>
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
        <Box component="nav" aria-label="Terms contents" sx={{ display: { xs: "none", md: "block" }, position: "sticky", top: 96 }}>
          <Typography sx={{ letterSpacing: "0.14em", textTransform: "uppercase", fontSize: 11, fontWeight: 700, color: "text.secondary" }}>
            Contents
          </Typography>
          <Box component="ol" sx={{ listStyle: "none", m: 0, mt: 1.5, p: 0, display: "grid", gap: 0.9, borderLeft: "1px solid", borderColor: "divider", pl: 2 }}>
            {termsSections.map((section) => (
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
          {termsSections.map((section) => (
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
            <Typography variant="h4">Contact</Typography>
            <Typography component="div" color="text.secondary" sx={{ mt: 1 }}>
              {TERMS_ENTITY}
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
              <Typography sx={{ fontWeight: 700 }}>&ldquo;{item.term}&rdquo;</Typography>
              <Typography color="text.secondary" sx={{ mt: 0.4 }}>
                {item.text}
              </Typography>
            </Box>
          ))}
        </Box>
      );

    default:
      return null;
  }
}
