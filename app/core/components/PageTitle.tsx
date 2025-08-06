import { SiteDetails } from "../../util/util";
import { ReactElement } from "react";
import { Link, Routes } from "blitz";
import { ActionIcon, Group, Title, Text, Badge, useMantineColorScheme } from "@mantine/core";
import { Logo } from "../../asset/Logo";

/**
 * The title component.
 *
 * Includes logo and website name.
 */
export function PageTitle(): ReactElement {
    const { colorScheme } = useMantineColorScheme();
    const isDark = colorScheme === "dark";

    return (
        <Group spacing="md" align="center">
            <Link href="/">
                <ActionIcon 
                    size="xl" 
                    radius="xl" 
                    variant="filled"
                    color="blue"
                    title="返回首页"
                    sx={{
                        "transition": "all 0.3s ease",
                        "display": "flex",
                        "alignItems": "center",
                        "justifyContent": "center",
                        "&:hover": {
                            "transform": "scale(1.1) rotate(5deg)",
                            "boxShadow": "0 8px 25px rgba(0, 123, 255, 0.3)"
                        }
                    }}
                >
                    <Logo />
                </ActionIcon>
            </Link>
            <Group spacing="xs" align="center">
                <Title 
                    order={1}
                    sx={{
                        "background": isDark 
                            ? "linear-gradient(135deg, #74b9ff 0%, #0984e3 100%)"
                            : "linear-gradient(135deg, #0984e3 0%, #74b9ff 100%)",
                        "backgroundClip": "text",
                        "WebkitBackgroundClip": "text",
                        "WebkitTextFillColor": "transparent",
                        "fontWeight": 800,
                        "letterSpacing": "-0.02em",
                        "display": "flex",
                        "alignItems": "center"
                    }}
                >
                    {SiteDetails.title}
                </Title>
                <Badge 
                    size="sm" 
                    variant="light" 
                    color="blue"
                    radius="md"
                    sx={{
                        "fontWeight": 600,
                        "letterSpacing": "0.02em",
                        "display": "flex",
                        "alignItems": "center",
                        "justifyContent": "center"
                    }}
                >
                    v1.0.0
                </Badge>
            </Group>
        </Group>
    );
}
