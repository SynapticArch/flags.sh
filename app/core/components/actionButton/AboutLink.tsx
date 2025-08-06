import { ReactElement } from "react";
import { Link } from "blitz";
import { ActionIcon, useMantineColorScheme } from "@mantine/core";
import { IconQuestionMark } from "@tabler/icons";
import { ActionButtonOptions } from "./interface/ActionButtonOptions";

/**
 * A component that links to the site's about page.
 */
export function AboutLink({ filled = false }: ActionButtonOptions): ReactElement {
    const { colorScheme } = useMantineColorScheme();
    const isDark = colorScheme === "dark";

    return (
        <Link href="/about">
            <ActionIcon 
                color="blue" 
                size="md" 
                radius="xl"
                variant={filled ? "filled" : "light"} 
                title="访问关于页面"
                sx={{
                    "display": "flex",
                    "alignItems": "center",
                    "justifyContent": "center",
                    "transition": "all 0.3s ease",
                    "&:hover": {
                        "transform": "scale(1.1) translateY(-2px)",
                        "boxShadow": "0 4px 12px rgba(0,0,0,0.2)"
                    }
                }}
            >
                <IconQuestionMark size={16} />
            </ActionIcon>
        </Link>
    );
}
