import 'react-native-gesture-handler';
import React from 'react';
import { StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { ThemeProvider } from './src/context/themeContext';
import { useTheme } from './src/constants';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import MainScreen from './src/screens/MainScreen';
import SettingsScreen from './src/screens/SettingsScreen';
import SplashScreen from './src/screens/SplashScreen';

// Navigation Types
export type RootStackParamList = {
    Splash: undefined;
    MainTabs: undefined;
};

export type TabParamList = {
    Home: undefined;
    Settings: undefined;
};

const Stack = createStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<TabParamList>();

// Bottom Tab Navigator
function MainTabNavigator() {
    const theme = useTheme();

    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                headerShown: false,
                tabBarIcon: ({ color, size }) => {
                    let iconName: string;

                    if (route.name === 'Home') {
                        iconName = 'home';
                    } else if (route.name === 'Settings') {
                        iconName = 'settings';
                    } else {
                        iconName = 'home';
                    }

                    return <MaterialIcons name={iconName} size={size} color={color} />;
                },
                tabBarActiveTintColor: theme.colors.tabActive,
                tabBarInactiveTintColor: theme.colors.tabInactive,
                tabBarStyle: {
                    backgroundColor: theme.colors.tabBackground,
                    borderTopColor: theme.colors.border,
                    borderTopWidth: 1,
                    paddingBottom: theme.spacing.xs,
                    paddingTop: theme.spacing.xs,
                    height: 60,
                    ...theme.shadows.sm,
                },
                tabBarLabelStyle: {
                    fontSize: theme.typography.fontSize.xs,
                    fontWeight: theme.typography.fontWeight.medium,
                    marginTop: theme.spacing.xs / 2,
                },
                tabBarIconStyle: {
                    marginTop: theme.spacing.xs,
                },
            })}
        >
            <Tab.Screen
                name="Home"
                component={MainScreen}
                options={{
                    tabBarLabel: 'Home',
                }}
            />
            <Tab.Screen
                name="Settings"
                component={SettingsScreen}
                options={{
                    tabBarLabel: 'Settings',
                }}
            />
        </Tab.Navigator>
    );
}

// App Content with Navigation
function AppContent() {
    const theme = useTheme();

    return (
        <>
            <StatusBar
                backgroundColor={theme.colors.background}
                barStyle={theme.isDark ? 'light-content' : 'dark-content'}
            />
            <NavigationContainer
                theme={{
                    dark: theme.isDark,
                    colors: {
                        primary: theme.colors.primary,
                        background: theme.colors.background,
                        card: theme.colors.card,
                        text: theme.colors.textPrimary,
                        border: theme.colors.border,
                        notification: theme.colors.primary,
                    },
                }}
            >
                <Stack.Navigator
                    screenOptions={{
                        headerShown: false,
                        gestureEnabled: true,
                    }}
                    initialRouteName="Splash"
                >
                    <Stack.Screen name="Splash" component={SplashScreen} />
                    <Stack.Screen name="MainTabs" component={MainTabNavigator} />
                </Stack.Navigator>
            </NavigationContainer>
        </>
    );
}

// Main App Component
function App() {
    return (
        <SafeAreaProvider>
            <ThemeProvider>
                <AppContent />
            </ThemeProvider>
        </SafeAreaProvider>
    );
}

export default App;
