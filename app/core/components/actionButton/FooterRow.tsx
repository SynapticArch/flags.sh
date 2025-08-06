import { Group, useMantineColorScheme } from "@mantine/core";
import { ThemeToggle } from "./ThemeToggle";
import { GitHubLink } from "./GitHubLink";
import { AboutLink } from "./AboutLink";
import { ActionButtonOptions } from "./interface/ActionButtonOptions";

/**
 * A pre-made group of the site's common locations.
 *
 * Includes theme toggle, GitHub link, and about link.
 */
export function FooterRow({ filled = false }: ActionButtonOptions) {
    const { colorScheme } = useMantineColorScheme();
    const isDark = colorScheme === "dark";

    return (
        <Group 
            noWrap 
            spacing="md"
            align="center"
            sx={{
                "padding": "8px 12px",
                "borderRadius": "20px",
                "backgroundColor": isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.03)",
                "backdropFilter": "blur(10px)",
                "border": `1px solid ${isDark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)"}`,
                "transition": "all 0.3s ease",
                "&:hover": {
                    "backgroundColor": isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.05)",
                    "transform": "translateY(-1px)",
                    "boxShadow": isDark 
                        ? "0 4px 12px rgba(0,0,0,0.3)" 
                        : "0 4px 12px rgba(0,0,0,0.1)"
                }
            }}
        >
            <ThemeToggle filled={filled} />
            <GitHubLink filled={filled} />
            <AboutLink filled={filled} />
        </Group>
    );
}
