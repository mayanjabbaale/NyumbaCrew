import React, { useEffect, useRef } from 'react'
import { Animated, StyleSheet, Text, View } from 'react-native'
import { Tabs } from 'expo-router'
import { House, Mails, Heart, User } from "lucide-react-native"

function TabItem({
    focused,
    color,
    label,
    children,
}: {
    focused: boolean
    color: string
    label: string
    children: React.ReactNode
}) {
    const underlineScale = useRef(new Animated.Value(focused ? 1 : 0)).current
    const underlineOpacity = useRef(new Animated.Value(focused ? 1 : 0)).current

    useEffect(() => {
        Animated.parallel([
            Animated.spring(underlineScale, {
                toValue: focused ? 1 : 0,
                useNativeDriver: true,
                tension: 180,
                friction: 14,
            }),
            Animated.timing(underlineOpacity, {
                toValue: focused ? 1 : 0,
                duration: 180,
                useNativeDriver: true,
            }),
        ]).start()
    }, [focused, underlineOpacity, underlineScale])

    return (
        <View style={styles.iconWrap}>
            {children}
            <View style={styles.labelWrap}>
                <Text style={[styles.labelText, { color }]}>{label}</Text>
            </View>
            <Animated.View
                pointerEvents="none"
                style={[
                    styles.underline,
                    {
                        opacity: underlineOpacity,
                        transform: [{ scaleX: underlineScale }],
                        backgroundColor: color,
                    },
                ]}
            />
        </View>
    )
}


const TabLayout = () => {
    return (
        <Tabs screenOptions={{
            headerShown: false,
            tabBarActiveTintColor: 'green',
            tabBarInactiveTintColor: 'black',
            tabBarShowLabel: false,
            tabBarStyle: {
                height: 90,
                backgroundColor: '#ffffff',
                borderTopWidth: 1,
                borderTopColor: '#e8e2e2',
                paddingHorizontal: '8%',
                paddingTop: 25,
            },
            tabBarItemStyle: {
                marginTop: -6,
            },
        }}>
            <Tabs.Screen
                name='index'
                options={{
                    title: "Home",
                    tabBarIcon: ({ focused, color }) => (
                        <TabItem focused={focused} color={color} label="Home">
                            <House color={color} />
                        </TabItem>
                    )
                }} />

            <Tabs.Screen
                name='tasks'
                options={{
                    title: "Tasks",
                    tabBarIcon: ({ focused, color }) => (
                        <TabItem focused={focused} color={color} label="Tasks">
                            <Mails color={color} />
                        </TabItem>
                    )
                }} />

            <Tabs.Screen
                name='myTaskers'
                options={{
                    title: "Taskers",
                    tabBarIcon: ({ focused, color }) => (
                        <TabItem focused={focused} color={color} label="Taskers">
                            <Heart color={color} />
                        </TabItem>
                    )
                }} />

            <Tabs.Screen
                name='profile'
                options={{
                    title: "Profile",
                    tabBarIcon: ({ focused, color }) => (
                        <TabItem focused={focused} color={color} label="Profile">
                            <User color={color} />
                        </TabItem>
                    )
                }} />
        </Tabs>
    )
}

export default TabLayout

const styles = StyleSheet.create({
    iconWrap: {
        alignItems: 'center',
        justifyContent: 'center',
        minWidth: 56,
        minHeight: 44,
    },
    labelWrap: {
        marginTop: 4,
    },
    labelText: {
        fontSize: 12,
        fontWeight: '600',
    },
    underline: {
        marginTop: 5,
        width: 20,
        height: 3,
        borderRadius: 999,
    },
})