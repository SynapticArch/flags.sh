import { ReactElement } from "react";
import { Head, Link, useRouter } from "blitz";
import { Center, Group, Title, Text, Anchor, Paper, Container, Badge, useMantineColorScheme, ActionIcon } from "@mantine/core";
import { IconArrowLeft, IconHome, IconAlertTriangle } from "@tabler/icons";

/**
 * The standard 404 page for Blitz.js and Mantine UI.
 */
export default function Page404(): ReactElement {
    const statusCode = 404;
    const title = "页面未找到";
    const { colorScheme } = useMantineColorScheme();
    const isDark = colorScheme === "dark";

    const router = useRouter();

    return (
        <>
            <Head>
                <title>
                    {statusCode}: {title}
                </title>
            </Head>

            {/* 背景渐变 */}
            <div style={{
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: isDark 
                    ? 'linear-gradient(135deg, #1a1b1e 0%, #25262b 50%, #2c2e33 100%)'
                    : 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 50%, #dee2e6 100%)',
                zIndex: -1
            }} />

            <Container size="sm" style={{ paddingTop: "2rem", paddingBottom: "2rem" }}>
                <Center sx={{ minHeight: "100vh", padding: "2rem 0" }}>
                    <Paper 
                        padding="xl" 
                        shadow="xl" 
                        withBorder 
                        radius="lg"
                        sx={theme => ({
                            "width": "100%",
                            "maxWidth": "500px",
                            "backgroundColor": isDark ? theme.colors.dark[7] : theme.white,
                            "border": `1px solid ${isDark ? theme.colors.dark[4] : theme.colors.gray[2]}`,
                            "backdropFilter": "blur(10px)",
                            "transition": "all 0.3s ease",
                            "&:hover": {
                                "transform": "translateY(-2px)",
                                "boxShadow": theme.shadows.xl
                            }
                        })}
                    >
                        <Group direction="column" spacing="xl" sx={{ alignItems: "center" }}>
                            {/* 错误图标和状态码 */}
                            <Group direction="column" spacing="md" sx={{ alignItems: "center" }}>
                                <ActionIcon 
                                    size={80} 
                                    radius="xl" 
                                    variant="filled"
                                    color="red"
                                    sx={{
                                        "display": "flex",
                                        "alignItems": "center",
                                        "justifyContent": "center",
                                        "transition": "all 0.3s ease",
                                        "&:hover": {
                                            "transform": "scale(1.1) rotate(10deg)"
                                        }
                                    }}
                                >
                                    <IconAlertTriangle size={40} />
                                </ActionIcon>
                                
                                <Title 
                                    order={1}
                                    sx={{
                                        "fontSize": "4rem",
                                        "fontWeight": 900,
                                        "background": isDark 
                                            ? "linear-gradient(135deg, #ff6b6b 0%, #ee5a24 100%)"
                                            : "linear-gradient(135deg, #ee5a24 0%, #ff6b6b 100%)",
                                        "backgroundClip": "text",
                                        "WebkitBackgroundClip": "text",
                                        "WebkitTextFillColor": "transparent",
                                        "letterSpacing": "-0.05em"
                                    }}
                                >
                                    {statusCode}
                                </Title>
                                
                                <Badge 
                                    size="lg" 
                                    variant="light" 
                                    color="red"
                                    radius="md"
                                    sx={{
                                        "display": "flex",
                                        "alignItems": "center",
                                        "justifyContent": "center"
                                    }}
                                >
                                    {title}
                                </Badge>
                            </Group>

                            {/* 错误描述 */}
                            <Text 
                                size="lg" 
                                color="dimmed" 
                                align="center"
                                sx={{ lineHeight: 1.6 }}
                            >
                                抱歉，您访问的页面不存在或已被移除。
                                <br />
                                请检查URL是否正确，或返回首页继续浏览。
                            </Text>

                            {/* 操作按钮 */}
                            <Group spacing="md">
                                <ActionIcon 
                                    size="lg" 
                                    radius="md" 
                                    variant="light"
                                    color="blue"
                                    title="返回上一页"
                                    onClick={() => {
                                        router.back();
                                    }}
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
                                    <IconArrowLeft size={20} />
                                </ActionIcon>
                                
                                <Link href="/" passHref>
                                    <ActionIcon 
                                        size="lg" 
                                        radius="md" 
                                        variant="light"
                                        color="green"
                                        title="返回首页"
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
                                        <IconHome size={20} />
                                    </ActionIcon>
                                </Link>
                            </Group>

                            {/* 快捷链接 */}
                            <Group spacing="md">
                                <Anchor 
                                    onClick={() => {
                                        router.back();
                                    }}
                                    color="blue"
                                    weight={600}
                                    sx={{
                                        "transition": "all 0.2s ease",
                                        "&:hover": {
                                            "transform": "translateY(-1px)"
                                        }
                                    }}
                                >
                                    返回上一页
                                </Anchor>
                                
                                <Link href="/" passHref>
                                    <Anchor 
                                        color="green" 
                                        weight={600}
                                        sx={{
                                            "transition": "all 0.2s ease",
                                            "&:hover": {
                                                "transform": "translateY(-1px)"
                                            }
                                        }}
                                    >
                                        返回首页
                                    </Anchor>
                                </Link>
                            </Group>
                        </Group>
                    </Paper>
                </Center>
            </Container>
        </>
    );
}
