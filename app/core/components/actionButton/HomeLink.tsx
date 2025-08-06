import { ReactElement } from "react";
import { Link } from "blitz";
import { ActionIcon } from "@mantine/core";
import { IconHome } from "@tabler/icons";
import { ActionButtonOptions } from "./interface/ActionButtonOptions";

/**
 * A component that links to the site's homepage.
 */
export function HomeLink({ filled = false }: ActionButtonOptions): ReactElement {
    return (
        <Link href="/">
            <ActionIcon 
                color="green" 
                size="lg" 
                radius="xl"
                variant={filled ? "filled" : "light"} 
                title="返回首页"
                sx={{
                    "display": "flex",
                    "alignItems": "center",
                    "justifyContent": "center"
                }}
            >
                <IconHome />
            </ActionIcon>
        </Link>
    );
}
