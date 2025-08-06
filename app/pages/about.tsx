import { SiteDetails } from "../util/util";
import { Center, Paper, Title, Text, useMantineColorScheme, Group, Anchor, Code, Container, Divider, Badge, Alert } from "@mantine/core";
import { SideBySide } from "@encode42/mantine-extras";
import { Layout } from "../core/layout/Layout";
import { PageTitle } from "../core/components/PageTitle";
import { FooterRow } from "../core/components/actionButton/FooterRow";
import { HomeLink } from "../core/components/actionButton/HomeLink";
import { Link } from "blitz";
import { IconInfoCircle, IconBook, IconHelp, IconExternalLink } from "@tabler/icons";

/**
 * 网站的关于页面。
 */
function About() {
    const { colorScheme } = useMantineColorScheme();
    const isDark = colorScheme === "dark";

    return (
        <>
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

            <Container size="lg" style={{ paddingTop: "2rem", paddingBottom: "2rem" }}>
                <Center sx={{ minHeight: "100vh", padding: "2rem 0" }}>
                    <Paper 
                        padding="xl" 
                        shadow="xl" 
                        withBorder 
                        radius="lg"
                        sx={theme => ({
                            "width": "100%",
                            "maxWidth": "800px",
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
                        <Group direction="column" spacing="xl" grow>
                            {/* 标题区域 */}
                            <Group position="apart" align="center">
                                <PageTitle />
                                <Badge 
                                    size="lg" 
                                    variant="gradient" 
                                    gradient={{ from: 'blue', to: 'cyan' }}
                                    leftSection={<IconInfoCircle size={16} />}
                                    sx={{
                                        "display": "flex",
                                        "alignItems": "center",
                                        "justifyContent": "center",
                                        "& .mantine-Badge-leftSection": {
                                            "display": "flex",
                                            "alignItems": "center"
                                        }
                                    }}
                                >
                                    关于我们
                                </Badge>
                            </Group>

                            <Divider />

                            {/* 主要内容 */}
                            <Group direction="column" spacing="lg" grow>
                                {/* 项目介绍 */}
                                <Paper 
                                    padding="lg" 
                                    radius="md" 
                                    withBorder
                                    sx={theme => ({
                                        "backgroundColor": isDark ? theme.colors.dark[6] : theme.colors.gray[0],
                                        "border": `1px solid ${isDark ? theme.colors.dark[4] : theme.colors.gray[2]}`,
                                        "transition": "all 0.2s ease",
                                        "&:hover": {
                                            "transform": "translateY(-1px)",
                                            "boxShadow": theme.shadows.md
                                        }
                                    })}
                                >
                                    <Group direction="column" spacing="md">
                                        <Group align="center" spacing="xs">
                                            <IconBook size={20} color={isDark ? "#74b9ff" : "#0984e3"} style={{ display: "flex", alignItems: "center" }} />
                                            <Title order={2} sx={{ display: "flex", alignItems: "center" }}>项目介绍</Title>
                                        </Group>
                                        <Text size="md" sx={{ lineHeight: 1.6 }}>
                                            {SiteDetails.title} 为您的Minecraft Java版服务器生成启动脚本。
                                            它功能简单易用，提供多种优化标志和预设脚本！
                                        </Text>
                                    </Group>
                                </Paper>

                                {/* 使用指南 */}
                                <Paper 
                                    padding="lg" 
                                    radius="md" 
                                    withBorder
                                    sx={theme => ({
                                        "backgroundColor": isDark ? theme.colors.dark[6] : theme.colors.gray[0],
                                        "border": `1px solid ${isDark ? theme.colors.dark[4] : theme.colors.gray[2]}`,
                                        "transition": "all 0.2s ease",
                                        "&:hover": {
                                            "transform": "translateY(-1px)",
                                            "boxShadow": theme.shadows.md
                                        }
                                    })}
                                >
                                    <Group direction="column" spacing="md">
                                        <Group align="center" spacing="xs">
                                            <IconHelp size={20} color={isDark ? "#74b9ff" : "#0984e3"} style={{ display: "flex", alignItems: "center" }} />
                                            <Title order={2} sx={{ display: "flex", alignItems: "center" }}>使用指南</Title>
                                        </Group>
                                        
                                        <Group direction="column" spacing="md">
                                            <Text size="md" sx={{ lineHeight: 1.6 }}>
                                                在<Link href="/" passHref>
                                                    <Anchor color="blue" weight={600}>首页</Anchor>
                                                </Link>，输入您的服务器jar文件名。
                                                这个jar文件应位于您的Minecraft服务器的根目录，那里有所有的配置文件。
                                                如果您还没下载服务器jar，可以查看 
                                                <Anchor href="https://papermc.io" target="_blank" color="blue">
                                                    Paper <IconExternalLink size={12} />
                                                </Anchor> 或 
                                                <Anchor href="https://purpurmc.org" target="_blank" color="blue">
                                                    Purpur <IconExternalLink size={12} />
                                                </Anchor>!
                                            </Text>
                                            
                                            <Text size="md" sx={{ lineHeight: 1.6 }}>
                                                使用滑块输入要分配给服务器的内存量。确保这个值至少比您可用内存少 <Code>2 GB</Code>，以便为操作系统和其他应用程序留出空间。
                                                例如，如果您的机器有 <Code>8 GB</Code> 内存，最多给服务器 <Code>6 GB</Code>。
                                            </Text>
                                            
                                            <Text size="md" sx={{ lineHeight: 1.6 }}>
                                                按您的喜好自定义脚本。您可以切换服务器的GUI，更改使用的标志等。默认设置对大多数使用场景已足够好。
                                            </Text>
                                            
                                            <Text size="md" sx={{ lineHeight: 1.6 }}>
                                                最后，执行生成的脚本！您可以从结果窗口复制脚本，或点击下载按钮获取准备就绪的脚本。
                                            </Text>
                                        </Group>
                                    </Group>
                                </Paper>

                                {/* 致谢 */}
                                <Alert 
                                    icon={<IconInfoCircle size={16} />} 
                                    title="致谢" 
                                    color="blue"
                                    variant="light"
                                    radius="md"
                                    sx={{
                                        "& .mantine-Alert-icon": {
                                            "display": "flex",
                                            "alignItems": "center"
                                        },
                                        "& .mantine-Alert-title": {
                                            "display": "flex",
                                            "alignItems": "center"
                                        }
                                    }}
                                >
                                    <Text size="sm" sx={{ lineHeight: 1.6 }}>
                                        本项目是在 
                                        <Anchor href="https://github.com/encode42/flags.sh" target="_blank" color="blue">
                                            encode42/flags.sh <IconExternalLink size={12} />
                                        </Anchor> 
                                        的原版的基础上中文汉化而来的，并已征得原作者同意，感谢原作者！
                                    </Text>
                                </Alert>
                            </Group>

                            {/* 底部链接 */}
                            <SideBySide 
                                leftSide={<HomeLink filled />} 
                                rightSide={<FooterRow />} 
                            />
                        </Group>
                    </Paper>
                </Center>
            </Container>
        </>
    );
}

About.getLayout = page => <Layout title="关于">{page}</Layout>;

export default About;