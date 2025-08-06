import { SiteDetails } from "../../../util/util";
import { ReactElement } from "react";
import { ActionIcon, Anchor, useMantineColorScheme } from "@mantine/core";
import { IconBrandGithub } from "@tabler/icons";
import { ActionButtonOptions } from "./interface/ActionButtonOptions";

/**
 * A component that links to the app's GitHub repository.
 */
export function GitHubLink({ filled = false }: ActionButtonOptions): ReactElement {
    const { colorScheme } = useMantineColorScheme();
    const isDark = colorScheme === "dark";

    return (
        <Anchor href='https://github.com/Happy-clo/flags.sh' target="_blank" rel="noopener noreferrer">
            <ActionIcon 
                color="gray" 
                size="md" 
                radius="xl"
                variant={filled ? "filled" : "light"} 
                title="访问 GitHub 仓库"
                sx={{
                    "display": "flex",
                    "alignItems": "center",
                    "justifyContent": "center",
                    "transition": "all 0.3s ease",
                    "&:hover": {
                        "transform": "scale(1.1) translateY(-2px)",
                        "boxShadow": "0 4px 12px rgba(0,0,0,0.2)",
                        "color": isDark ? "#ffffff" : "#000000"
                    }
                }}
            >
                <IconBrandGithub size={16} />
            </ActionIcon>
        </Anchor>
    );
}