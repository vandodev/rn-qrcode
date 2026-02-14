import { Tabs } from "expo-router"
import { MaterialCommunityIcons } from '@expo/vector-icons';
import {StatusBar} from 'expo-status-bar'

export default function Rootlayout(){
    return(
        <>
            <StatusBar style="dark" /> 
            <Tabs
                screenOptions={{
                    tabBarShowLabel:false,
                    headerShown: false,
                    tabBarActiveTintColor:'blue',
                    tabBarInactiveTintColor: 'gray'
                }}
            >
                <Tabs.Screen name="index" options={{
                    tabBarIcon: ({color}) => (
                        <MaterialCommunityIcons name="qrcode-scan" size={24} color={color} />
                    )
                }} />

                <Tabs.Screen name="generator" options={{
                    tabBarIcon: ({color}) => (
                        <MaterialCommunityIcons name="qrcode-plus" size={24} color={color} />
                    )
                }} />

            </Tabs>        
        </>
    )
}