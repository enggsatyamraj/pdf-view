import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    SafeAreaView,
    Switch,
} from 'react-native';
import { useTheme } from '../constants';
import { useThemedStyles } from '../hooks/useThemedStyles';
import { useThemeMode } from '../context/themeContext';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';

const SettingsScreen: React.FC = () => {
    const theme = useTheme();
    const styles = useThemedStyles(createStyles);
    const { themeMode, setThemeMode, isDark } = useThemeMode();

    const SettingItem = ({ icon, title, subtitle, onPress, rightComponent }: any) => (
        <TouchableOpacity style={styles.settingItem} onPress={onPress}>
            <View style={styles.settingIcon}>
                <MaterialIcons name={icon} size={20} color={theme.colors.iconActive} />
            </View>
            <View style={styles.settingContent}>
                <Text style={styles.settingTitle}>{title}</Text>
                {subtitle && <Text style={styles.settingSubtitle}>{subtitle}</Text>}
            </View>
            {rightComponent || (
                <MaterialIcons name="chevron-right" size={20} color={theme.colors.iconSecondary} />
            )}
        </TouchableOpacity>
    );

    const SectionHeader = ({ title }: { title: string }) => (
        <Text style={styles.sectionHeader}>{title}</Text>
    );

    const handleThemeToggle = () => {
        if (themeMode === 'system') {
            setThemeMode('light');
        } else if (themeMode === 'light') {
            setThemeMode('dark');
        } else {
            setThemeMode('system');
        }
    };

    const getThemeText = () => {
        switch (themeMode) {
            case 'light':
                return 'Light Mode';
            case 'dark':
                return 'Dark Mode';
            default:
                return 'System Default';
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Settings</Text>
                <TouchableOpacity style={styles.profileButton}>
                    <Ionicons name="person-circle" size={32} color={theme.colors.iconPrimary} />
                </TouchableOpacity>
            </View>

            <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
                {/* Appearance Section */}
                <SectionHeader title="Appearance" />
                <View style={styles.section}>
                    <SettingItem
                        icon="palette"
                        title="Theme"
                        subtitle={getThemeText()}
                        onPress={handleThemeToggle}
                        rightComponent={
                            <Switch
                                value={isDark}
                                onValueChange={handleThemeToggle}
                                trackColor={{
                                    false: theme.colors.muted,
                                    true: theme.colors.primary,
                                }}
                                thumbColor={theme.commonColors.white}
                            />
                        }
                    />
                </View>

                {/* PDF Settings */}
                <SectionHeader title="PDF Settings" />
                <View style={styles.section}>
                    <SettingItem
                        icon="zoom-in"
                        title="Default Zoom"
                        subtitle="Fit to width"
                        onPress={() => {}}
                    />
                    <SettingItem
                        icon="rotate-right"
                        title="Auto-rotate"
                        subtitle="Follow device orientation"
                        onPress={() => {}}
                        rightComponent={
                            <Switch
                                value={true}
                                onValueChange={() => {}}
                                trackColor={{
                                    false: theme.colors.muted,
                                    true: theme.colors.primary,
                                }}
                                thumbColor={theme.commonColors.white}
                            />
                        }
                    />
                    <SettingItem
                        icon="bookmark"
                        title="Remember Last Page"
                        subtitle="Resume from where you left off"
                        onPress={() => {}}
                        rightComponent={
                            <Switch
                                value={true}
                                onValueChange={() => {}}
                                trackColor={{
                                    false: theme.colors.muted,
                                    true: theme.colors.primary,
                                }}
                                thumbColor={theme.commonColors.white}
                            />
                        }
                    />
                </View>

                {/* Storage Section */}
                <SectionHeader title="Storage" />
                <View style={styles.section}>
                    <SettingItem
                        icon="folder"
                        title="Default Download Location"
                        subtitle="Downloads folder"
                        onPress={() => {}}
                    />
                    <SettingItem
                        icon="delete-sweep"
                        title="Clear Cache"
                        subtitle="Free up space"
                        onPress={() => {}}
                    />
                </View>

                {/* About Section */}
                <SectionHeader title="About" />
                <View style={styles.section}>
                    <SettingItem
                        icon="info"
                        title="App Version"
                        subtitle="1.0.0"
                        onPress={() => {}}
                    />
                    <SettingItem
                        icon="help"
                        title="Help & Support"
                        subtitle="Get help with the app"
                        onPress={() => {}}
                    />
                    <SettingItem
                        icon="star"
                        title="Rate App"
                        subtitle="Share your feedback"
                        onPress={() => {}}
                    />
                    <SettingItem
                        icon="privacy-tip"
                        title="Privacy Policy"
                        subtitle="How we protect your data"
                        onPress={() => {}}
                    />
                </View>

                <View style={styles.bottomSpacing} />
            </ScrollView>
        </SafeAreaView>
    );
};

const createStyles = (theme: any) =>
    StyleSheet.create({
        container: {
            flex: 1,
            backgroundColor: theme.colors.background,
        },
        header: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingHorizontal: theme.spacing.padding.screen,
            paddingVertical: theme.spacing.lg,
            backgroundColor: theme.colors.backgroundSecondary,
            ...theme.shadows.sm,
        },
        headerTitle: {
            fontSize: theme.typography.fontSize['2xl'],
            fontWeight: theme.typography.fontWeight.bold,
            color: theme.colors.textPrimary,
        },
        profileButton: {
            padding: theme.spacing.xs,
        },
        content: {
            flex: 1,
        },
        sectionHeader: {
            fontSize: theme.typography.fontSize.sm,
            fontWeight: theme.typography.fontWeight.semibold,
            color: theme.colors.textSecondary,
            marginTop: theme.spacing['2xl'],
            marginBottom: theme.spacing.md,
            marginHorizontal: theme.spacing.padding.screen,
            textTransform: 'uppercase',
            letterSpacing: theme.typography.letterSpacing.wide,
        },
        section: {
            backgroundColor: theme.colors.card,
            marginHorizontal: theme.spacing.padding.screen,
            borderRadius: theme.spacing.radius.lg,
            overflow: 'hidden',
            ...theme.shadows.sm,
        },
        settingItem: {
            flexDirection: 'row',
            alignItems: 'center',
            paddingHorizontal: theme.spacing.lg,
            paddingVertical: theme.spacing.lg,
            borderBottomWidth: 1,
            borderBottomColor: theme.colors.border,
        },
        settingIcon: {
            width: 32,
            height: 32,
            borderRadius: theme.spacing.radius.md,
            backgroundColor: theme.colors.accent,
            justifyContent: 'center',
            alignItems: 'center',
            marginRight: theme.spacing.md,
        },
        settingContent: {
            flex: 1,
        },
        settingTitle: {
            fontSize: theme.typography.fontSize.base,
            fontWeight: theme.typography.fontWeight.medium,
            color: theme.colors.textPrimary,
        },
        settingSubtitle: {
            fontSize: theme.typography.fontSize.sm,
            color: theme.colors.textSecondary,
            marginTop: theme.spacing.xs,
        },
        bottomSpacing: {
            height: theme.spacing['4xl'],
        },
    });

export default SettingsScreen;
