import type { LinkButton } from "@/types/components";

export const testflightUrl = "https://testflight.apple.com/join/Ua9VHj99";
export const discordUrl = "https://discord.gg/Yh3E2YYrKu";

// Homepage buttons, their titles and alts are in localizations under homepage.buttons
export const linkButtons: LinkButton[] = [
  { key: "testflight", symbol: "fan", url: testflightUrl },
  { key: "discord", symbol: "discord", url: discordUrl },
  { key: "github", symbol: "github", url: "https://github.com/radblesk/" },
  {
    key: "developer",
    symbol: "coffee-icon",
    url: "https://donate.stripe.com/3cI4gAc0HfDP60D8hZ5gc00",
  },
];
