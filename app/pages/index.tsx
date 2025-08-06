import { useEffect, useState } from "react";
import { Center, Group, Paper, Text, TextInput, Title, Switch, Code, ActionIcon, useMantineColorScheme, Select, Container, Badge, Divider, Alert, useMantineTheme } from "@mantine/core";
import { InputCaption, Label, MarkedSlider, saveText, SelectDescription, SideBySide } from "@encode42/mantine-extras";
import { IconAlertCircle, IconArchive, IconDownload, IconTool, IconServer, IconSettings, IconCode, IconCopy, IconCheck } from "@tabler/icons";
import { Prism } from "@mantine/prism";
import { Layout } from "../core/layout/Layout";
import { PageTitle } from "../core/components/PageTitle";
import { FooterRow } from "../core/components/actionButton/FooterRow";
import { FlagModal } from "../core/components/modal/FlagModal";
import { MemoryModal } from "../core/components/modal/MemoryModal";
import { Flags, FlagType } from "../data/Flags";
import { EnvironmentIcon, Environments, EnvironmentType, getIcon } from "../data/Environments";

// TODO: API
// TODO: 分享按钮
// TODO: 国际化

// BUG: Java标签 -> 启用Pterodactyl -> 应用 -> 禁用Pterodactyl -> 应用 -> GUI仍将被禁用

/**
 * 标志选择器的数据结构。
 */
interface FlagSelector {
    /**
     * 条目的键值。
     */
    "value": string,

    /**
     * 条目的标签。
     */
    "label": string,

    /**
     * 条目的描述。
     */
    "description"?: string
}

interface EnvironmentTab {
    "key": string,
    "label": string,
    "icon": EnvironmentIcon
}

interface HomeProps {
    "environmentTabs": EnvironmentTab[],
    "flagSelectors": FlagSelector[]
}

/**
 * 网站的首页。
 */
function Home({ environmentTabs, flagSelectors }: HomeProps) {
    const { colorScheme } = useMantineColorScheme();
    const theme = useMantineTheme();
    const isDark = colorScheme === "dark";

    const defaultFilename = "server.jar";
    const [filename, setFileName] = useState<string>(defaultFilename);
    const [memory, setMemory] = useState<number>(4);
    const [copied, setCopied] = useState(false);

    const [toggles, setToggles] = useState({
        "gui": false,
        "autoRestart": false,
        "pterodactyl": false,
        "modernVectors": true
    });

    const [result, setResult] = useState<string>("加载中...");

    const [environment, setEnvironment] = useState<EnvironmentType>(Environments.default);
    const [selectedFlags, setSelectedFlags] = useState<FlagType>(Flags.default);
    const [invalidFilename, setInvalidFilename] = useState<boolean | string>(false);

    const [openMemoryModal, setOpenMemoryModal] = useState(false);
    const [openFlagModal, setOpenFlagModal] = useState(false);

    const [disabled, setDisabled] = useState({ ...selectedFlags.disabled, ...environment.disabled });

    // 复制到剪贴板
    const copyToClipboard = async () => {
        try {
            await navigator.clipboard.writeText(result);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch (err) {
            console.error('复制失败:', err);
        }
    };

    // 环境开关变化时
    useEffect(() => {
        if (!environment.requires) {
            return;
        }

        // 遍历每个要求
        for (const [key, value] of Object.entries(environment.requires)) {
            const newDisabled = disabled;

            // 遍历每个排除项
            for (const exclude of value.excludes) {
                // 如果需要，则禁用开关
                if (toggles[exclude]) {
                    newDisabled[key] = true;
                }
            }

            setDisabled(newDisabled);
        }
    }, [toggles, disabled, environment]);

    // 更新禁用组件
    useEffect(() => {
        setDisabled({ ...selectedFlags.disabled, ...environment.disabled });
    }, [environment.disabled, selectedFlags.disabled]);

    // 更改选项时
    useEffect(() => {
        // 获取目标内存
        let targetMem = memory;
        if (!disabled.pterodactyl && toggles.pterodactyl) {
            targetMem = (85 / 100) * targetMem;
        }

        // 创建脚本
        const flags = selectedFlags.result({
            "memory": targetMem,
            "filename": filename.replaceAll(/\s/g, "\\ "),
            "gui": !disabled.gui && toggles.gui,
            "pterodactyl": !disabled.pterodactyl && toggles.pterodactyl,
            "modernVectors": !disabled.modernVectors && toggles.modernVectors
        });
        const script = environment.result({ flags, "autoRestart": toggles.autoRestart });

        setResult(script);
    }, [filename, memory, toggles, selectedFlags, environment, disabled]);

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

            {/* 控制中心 */}
            <Container 
                size="lg" 
                style={{ 
                    paddingTop: "2rem", 
                    paddingBottom: "2rem",
                    minHeight: "100vh",
                    // 移动端优化
                    ...(theme.fn.smallerThan('sm') ? {
                        paddingTop: '0.5rem',
                        paddingBottom: '0.5rem',
                    } : {})
                }}
                sx={{
                    // 响应式容器
                    [theme.fn.smallerThan('sm')]: {
                        padding: '0.5rem',
                        maxWidth: '100%',
                        minWidth: 0,
                    },
                    [theme.fn.largerThan('md')]: {
                        padding: '2rem'
                    }
                }}
            >
                <Center sx={{ 
                    minHeight: "100vh", 
                    padding: "2rem 0",
                    [theme.fn.smallerThan('sm')]: {
                        padding: "0.5rem 0"
                    }
                }}>
                    <Paper 
                        padding="xl" 
                        shadow="xl" 
                        withBorder 
                        radius="lg"
                        sx={theme => ({
                            "width": "100%",
                            "maxWidth": "1200px",
                            "backgroundColor": isDark ? theme.colors.dark[7] : theme.white,
                            "border": `1px solid ${isDark ? theme.colors.dark[4] : theme.colors.gray[2]}`,
                            "backdropFilter": "blur(10px)",
                            "transition": "all 0.3s ease",
                            "padding": '2rem',
                            [theme.fn.smallerThan('sm')]: {
                                padding: '0.5rem',
                                margin: '0.25rem',
                                maxWidth: '100%',
                            },
                            [theme.fn.smallerThan('md')]: {
                                padding: '1rem'
                            }
                        })}
                    >
                        <Group direction="column" spacing="xl" grow sx={{
                            [theme.fn.smallerThan('sm')]: {
                                spacing: 'md',
                            }
                        }}>
                            {/* 标题区域 */}
                            <Group 
                                position="apart" 
                                align="center"
                                sx={{
                                    [theme.fn.smallerThan('sm')]: {
                                        flexDirection: 'column',
                                        gap: '0.5rem',
                                        alignItems: 'stretch',
                                    }
                                }}
                            >
                                <PageTitle />
                                <Badge 
                                    size="md" 
                                    variant="gradient" 
                                    gradient={{ from: 'blue', to: 'cyan' }}
                                    leftSection={<IconServer size={14} />}
                                    sx={{
                                        "display": "flex",
                                        "alignItems": "center",
                                        "justifyContent": "center",
                                        "fontSize": '1rem',
                                        "padding": '0.25rem 0.75rem',
                                        "minWidth": 0,
                                        [theme.fn.smallerThan('sm')]: {
                                            fontSize: '0.75rem',
                                            padding: '0.25rem 0.5rem',
                                        }
                                    }}
                                >
                                    Minecraft 启动脚本生成器
                                </Badge>
                            </Group>

                            <Divider />

                            {/* 主要内容区域 */}
                            <Group 
                                grow 
                                align="flex-start" 
                                spacing="xl"
                                sx={{
                                    [theme.fn.smallerThan('md')]: {
                                        flexDirection: 'column',
                                        gap: '1rem',
                                    },
                                    [theme.fn.smallerThan('sm')]: {
                                        gap: '0.5rem',
                                    }
                                }}
                            >
                                {/* 左侧配置面板 */}
                                <Paper 
                                    padding="md" 
                                    radius="md" 
                                    withBorder
                                    sx={theme => ({
                                        "backgroundColor": isDark ? theme.colors.dark[6] : theme.colors.gray[0],
                                        "border": `1px solid ${isDark ? theme.colors.dark[4] : theme.colors.gray[2]}`,
                                        "transition": "all 0.2s ease",
                                        "padding": '1rem',
                                        [theme.fn.smallerThan('sm')]: {
                                            padding: '0.5rem',
                                        }
                                    })}
                                >
                                    <Group direction="column" spacing="lg">
                                        <Group position="apart" align="center">
                                            <Group align="center" spacing="xs">
                                                <IconSettings size={20} style={{ display: "flex", alignItems: "center" }} />
                                                <Text 
                                                    size="md" 
                                                    weight={600} 
                                                    color={isDark ? "white" : "dark"} 
                                                    sx={{ 
                                                        display: "flex", 
                                                        alignItems: "center",
                                                        fontSize: '1.1rem',
                                                        [theme.fn.smallerThan('sm')]: {
                                                            fontSize: '0.95rem'
                                                        }
                                                    }}
                                                >
                                                    服务器配置
                                                </Text>
                                            </Group>
                                        </Group>

                                        {/* 文件名选择器 */}
                                        <InputCaption text="用于启动服务器的文件。位于与您的配置文件相同的目录中。">
                                            <Label label="文件名">
                                                <TextInput 
                                                    defaultValue={defaultFilename} 
                                                    error={invalidFilename} 
                                                    icon={<IconArchive size={16} />} 
                                                    radius="md"
                                                    size={theme.fn.smallerThan('sm') ? 'sm' : 'md'}
                                                    styles={theme => ({
                                                        "input": {
                                                            "transition": "all 0.2s ease",
                                                            fontSize: theme.fn.smallerThan('sm') ? '0.9rem' : '1rem',
                                                            "&:focus": {
                                                                "transform": "scale(1.02)"
                                                            }
                                                        }
                                                    })}
                                                    onChange={event => {
                                                        const value = event.target.value;

                                                        // 确保输入有效
                                                        if (!value.includes(".jar")) {
                                                            setInvalidFilename("文件名必须以 .jar 结尾");
                                                        } else {
                                                            setInvalidFilename(false);
                                                            setFileName(event.target.value);
                                                        }
                                                    }}
                                                />
                                            </Label>
                                        </InputCaption>

                                        {/* 内存选择器 */}
                                        <Label label="内存分配" icon={
                                            <ActionIcon 
                                                size="xs" 
                                                variant="light" 
                                                color="blue"
                                                radius="xl"
                                                onClick={() => {
                                                    setOpenMemoryModal(true);
                                                }}
                                                sx={{
                                                    "display": "flex",
                                                    "alignItems": "center",
                                                    "justifyContent": "center"
                                                }}
                                            >
                                                <IconTool />
                                            </ActionIcon>
                                        }>
                                            <MarkedSlider 
                                                interval={4} 
                                                step={0.5} 
                                                min={0.5} 
                                                max={24} 
                                                value={memory} 
                                                thumbLabel="内存分配滑块" 
                                                label={value => `${value.toFixed(1)} GB`}
                                                intervalLabel={value => `${value} GB`}
                                                onChange={value => {
                                                    setMemory(value);
                                                }}
                                                size={theme.fn.smallerThan('sm') ? 'sm' : 'md'}
                                                styles={theme => ({
                                                    "thumb": {
                                                        "transition": "all 0.2s ease",
                                                        width: theme.fn.smallerThan('sm') ? 18 : 24,
                                                        height: theme.fn.smallerThan('sm') ? 18 : 24,
                                                        "&:hover": {
                                                            "transform": "scale(1.1)"
                                                        }
                                                    }
                                                })}
                                            />
                                        </Label>

                                        {/* 标志选择器 */}
                                        <Label label="优化标志" icon={
                                            <ActionIcon 
                                                size="xs" 
                                                variant="light" 
                                                color="green"
                                                radius="xl"
                                                onClick={() => {
                                                    setOpenFlagModal(true);
                                                }}
                                                sx={{
                                                    "display": "flex",
                                                    "alignItems": "center",
                                                    "justifyContent": "center"
                                                }}
                                            >
                                                <IconTool />
                                            </ActionIcon>
                                        }>
                                            <Select 
                                                value={selectedFlags.key} 
                                                itemComponent={SelectDescription} 
                                                radius="md"
                                                size={theme.fn.smallerThan('sm') ? 'sm' : 'md'}
                                                styles={theme => ({
                                                    "dropdown": {
                                                        "background": isDark ? theme.colors.dark[8] : theme.colors.gray[0]
                                                    },
                                                    "input": {
                                                        "transition": "all 0.2s ease",
                                                        fontSize: theme.fn.smallerThan('sm') ? '0.9rem' : '1rem',
                                                        "&:focus": {
                                                            "transform": "scale(1.02)"
                                                        }
                                                    }
                                                })} 
                                                onChange={value => {
                                                    if (!value) {
                                                        return;
                                                    }

                                                    setSelectedFlags(Flags.types[value] ?? selectedFlags);
                                                }} 
                                                data={flagSelectors} 
                                            />
                                        </Label>
                                    </Group>
                                </Paper>

                                {/* 右侧选项面板 */}
                                <Paper 
                                    padding="md" 
                                    radius="md" 
                                    withBorder
                                    sx={theme => ({
                                        "backgroundColor": isDark ? theme.colors.dark[6] : theme.colors.gray[0],
                                        "border": `1px solid ${isDark ? theme.colors.dark[4] : theme.colors.gray[2]}`,
                                        "transition": "all 0.2s ease",
                                        "padding": '1rem',
                                        [theme.fn.smallerThan('sm')]: {
                                            padding: '0.5rem',
                                        }
                                    })}
                                >
                                    <Group direction="column" spacing="lg">
                                        <Group position="apart" align="center">
                                            <Group align="center" spacing="xs">
                                                <IconSettings size={20} style={{ display: "flex", alignItems: "center" }} />
                                                <Text 
                                                    size="md" 
                                                    weight={600} 
                                                    color={isDark ? "white" : "dark"} 
                                                    sx={{ 
                                                        display: "flex", 
                                                        alignItems: "center",
                                                        fontSize: '1.1rem',
                                                        [theme.fn.smallerThan('sm')]: {
                                                            fontSize: '0.95rem'
                                                        }
                                                    }}
                                                >
                                                    高级选项
                                                </Text>
                                            </Group>
                                        </Group>

                                        {/* 杂项开关 */}
                                        <InputCaption text="启用服务器的GUI控制面板。在没有桌面的环境中自动禁用。">
                                            <Switch 
                                                label="GUI 界面" 
                                                checked={!disabled.gui && toggles.gui} 
                                                disabled={disabled.gui} 
                                                size={theme.fn.smallerThan('sm') ? 'sm' : 'md'}
                                                styles={theme => ({
                                                    "root": {
                                                        "transition": "all 0.2s ease"
                                                    }
                                                })}
                                                onChange={event => {
                                                    setToggles({ ...toggles, "gui": event.target.checked });
                                                }} 
                                            />
                                        </InputCaption>
                                        
                                        <InputCaption text="在服务器崩溃或停止后自动重启。按CTRL + C退出脚本。">
                                            <Switch 
                                                label="自动重启" 
                                                checked={!disabled.autoRestart && toggles.autoRestart} 
                                                disabled={disabled.autoRestart} 
                                                size={theme.fn.smallerThan('sm') ? 'sm' : 'md'}
                                                styles={theme => ({
                                                    "root": {
                                                        "transition": "all 0.2s ease"
                                                    }
                                                })}
                                                onChange={event => {
                                                    setToggles({ ...toggles, "autoRestart": event.target.checked });
                                                }} 
                                            />
                                        </InputCaption>
                                    </Group>
                                </Paper>
                            </Group>

                            {/* 结果区域 */}
                            <Paper 
                                padding="md" 
                                radius="md" 
                                withBorder
                                sx={theme => ({
                                    "backgroundColor": isDark ? theme.colors.dark[8] : theme.colors.gray[1],
                                    "border": `1px solid ${isDark ? theme.colors.dark[4] : theme.colors.gray[2]}`,
                                    "transition": "all 0.2s ease",
                                    "padding": '1rem',
                                    [theme.fn.smallerThan('sm')]: {
                                        padding: '0.5rem',
                                    }
                                })}
                            >
                                <Group direction="column" spacing="md">
                                    <Group 
                                        position="apart" 
                                        align="center"
                                        sx={{
                                            [theme.fn.smallerThan('sm')]: {
                                                flexDirection: 'column',
                                                gap: '0.5rem',
                                                alignItems: 'stretch'
                                            }
                                        }}
                                    >
                                        <Label label={
                                            <Group align="center" spacing="xs">
                                                <IconCode size={24} style={{ display: "flex", alignItems: "center" }} />
                                                <Text 
                                                    size="lg" 
                                                    weight={700} 
                                                    color={isDark ? "white" : "dark"} 
                                                    sx={{ 
                                                        display: "flex", 
                                                        alignItems: "center",
                                                        fontSize: '1.1rem',
                                                        [theme.fn.smallerThan('sm')]: {
                                                            fontSize: '0.95rem'
                                                        }
                                                    }}
                                                >
                                                    生成的启动脚本
                                                </Text>
                                            </Group>
                                        } />
                                        
                                        <Group spacing="xs">
                                            <ActionIcon 
                                                color="blue" 
                                                variant="light" 
                                                size={theme.fn.smallerThan('sm') ? 'sm' : 'md'} 
                                                radius="xl"
                                                title="复制到剪贴板"
                                                onClick={copyToClipboard}
                                                sx={{
                                                    "display": "flex",
                                                    "alignItems": "center",
                                                    "justifyContent": "center"
                                                }}
                                            >
                                                {copied ? <IconCheck size={16} /> : <IconCopy size={16} />}
                                            </ActionIcon>
                                            
                                            <ActionIcon 
                                                color="green" 
                                                variant="light" 
                                                size={theme.fn.smallerThan('sm') ? 'sm' : 'md'} 
                                                radius="xl"
                                                title="下载当前脚本" 
                                                disabled={disabled.download} 
                                                onClick={() => {
                                                    if (environment.file) {
                                                        saveText(result, environment.file);
                                                    }
                                                }}
                                                sx={{
                                                    "display": "flex",
                                                    "alignItems": "center",
                                                    "justifyContent": "center"
                                                }}
                                            >
                                                <IconDownload size={16} />
                                            </ActionIcon>
                                        </Group>
                                    </Group>

                                    <Prism.Tabs 
                                        styles={theme => ({
                                            "copy": {
                                                "backgroundColor": isDark ? theme.colors.dark[6] : theme.colors.gray[0],
                                                "borderRadius": theme.radius.xs,
                                                "transition": "all 0.2s ease",
                                                fontSize: theme.fn.smallerThan('sm') ? '0.85rem' : '1rem',
                                                "&:hover": {
                                                    "transform": "scale(1.05)"
                                                }
                                            },
                                            "line": {
                                                "whiteSpace": "pre-wrap"
                                            },
                                            "tab": {
                                                "transition": "all 0.2s ease",
                                                fontSize: theme.fn.smallerThan('sm') ? '0.85rem' : '1rem',
                                                "&:hover": {
                                                    "transform": "translateY(-1px)"
                                                },
                                                [theme.fn.smallerThan('sm')]: {
                                                    padding: '0.25rem 0.5rem'
                                                }
                                            },
                                            // 响应式调整
                                            "tabsList": {
                                                [theme.fn.smallerThan('sm')]: {
                                                    flexWrap: 'wrap',
                                                    gap: '0.25rem'
                                                }
                                            }
                                        })} 
                                        onTabChange={active => {
                                            // 从标签获取选中的类型
                                            const key = Object.keys(Environments.types)[active]; // TODO: 这是不可靠的，但tabKey不起作用
                                            if (!key) {
                                                return;
                                            }

                                            // 切换不适用的组件
                                            const env = Environments.types[key];
                                            if (!env) {
                                                return;
                                            }

                                            setEnvironment(env);
                                        }}
                                    >
                                        {environmentTabs.map(env => (
                                            <Prism.Tab 
                                                key={env.key} 
                                                label={env.label} 
                                                icon={getIcon(env.icon)} 
                                                withLineNumbers 
                                                language="bash"
                                            >
                                                {result}
                                            </Prism.Tab>
                                        ))}
                                    </Prism.Tabs>
                                </Group>
                            </Paper>

                            {/* 警告和底部链接 */}
                            <Group direction="column" spacing="md" sx={{
                                [theme.fn.smallerThan('sm')]: {
                                    spacing: 'sm',
                                }
                            }}>
                                {/* 低内存警告 */}
                                {memory < 4 && (
                                    <Alert 
                                        icon={<IconAlertCircle size={16} />} 
                                        title="内存不足警告" 
                                        color="yellow"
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
                                        <Text size="sm">
                                            建议至少分配 <Code>4 GB</Code> 内存以获得最佳性能。
                                        </Text>
                                    </Alert>
                                )}

                                {/* 底部链接 */}
                                <SideBySide 
                                    leftSide={
                                        <Group noWrap align="center">
                                            <Text 
                                                size="sm" 
                                                color="dimmed" 
                                                sx={{ 
                                                    display: "flex", 
                                                    alignItems: "center",
                                                    fontSize: '0.9rem',
                                                    [theme.fn.smallerThan('sm')]: {
                                                        fontSize: '0.75rem'
                                                    }
                                                }}
                                            >
                                                快速生成 Minecraft 服务器启动脚本
                                            </Text>
                                        </Group>
                                    } 
                                    rightSide={
                                        <FooterRow />
                                    } 
                                />
                            </Group>
                        </Group>
                    </Paper>
                </Center>
            </Container>

            {/* Modals */}
            <MemoryModal open={{
                "value": openMemoryModal,
                "set": setOpenMemoryModal
            }} defaultMemory={{
                "value": memory,
                "set": setMemory
            }} defaultPterodactyl={{
                "value": !disabled.pterodactyl && toggles.pterodactyl,
                "set": value => {
                    setToggles({ ...toggles, "pterodactyl": value });
                },
                "disabled": disabled.pterodactyl ?? false
            }} />

            <FlagModal open={{
                "value": openFlagModal,
                "set": setOpenFlagModal
            }} defaultModernVectors={{
                "value": !disabled.modernVectors && toggles.modernVectors,
                "set": value => {
                    setToggles({ ...toggles, "modernVectors": value });
                },
                "disabled": disabled.modernVectors ?? false
            }} />
        </>
    );
}

Home.getLayout = page => <Layout>{page}</Layout>;

export function getStaticProps() {
    // Generate environment tabs from environments
    const environmentTabs: EnvironmentTab[] = [];
    for (const [key, value] of Object.entries(Environments.types)) {
        environmentTabs.push({
            "key": key,
            "label": value.label,
            "icon": value.icon
        });
    }

    // Generate flag selector
    const flagSelectors: FlagSelector[] = [];
    for (const value of Object.values(Flags.types)) {
        flagSelectors.push({
            "value": value.key,
            "label": value.label,
            "description": value.description
        });
    }

    return {
        "props": {
            environmentTabs,
            flagSelectors
        }
    };
}

export default Home;
