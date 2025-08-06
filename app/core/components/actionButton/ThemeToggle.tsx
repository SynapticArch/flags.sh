import { ReactElement } from "react";
import { ActionIcon, useMantineColorScheme } from "@mantine/core";
import { IconMoon, IconSun } from "@tabler/icons";
import { ActionButtonOptions } from "./interface/ActionButtonOptions";


/**
 * A component that toggles between light and dark mode.
 */
export function ThemeToggle({ filled = false }: ActionButtonOptions): ReactElement {
    const { colorScheme, toggleColorScheme } = useMantineColorScheme();
    const isDark = colorScheme === "dark";

    return (
        <ActionIcon 
            variant={filled ? "filled" : "light"}
            color={isDark ? "yellow" : "blue"}
            size="md" 
            radius="xl"
            title={`切换到${isDark ? "浅色" : "深色"}模式`} 
            onClick={() => {
                toggleColorScheme();
            }}
            sx={{
                "display": "flex",
                "alignItems": "center",
                "justifyContent": "center",
                "transition": "all 0.3s ease",
                "&:hover": {
                    "transform": "scale(1.1) rotate(15deg)",
                    "boxShadow": isDark 
                        ? "0 4px 12px rgba(255, 193, 7, 0.4)" 
                        : "0 4px 12px rgba(102, 126, 234, 0.4)"
                }
            }}
        >
            {isDark ? <IconSun size={16} /> : <IconMoon size={16} />}
        </ActionIcon>
    );
}

