import React, { useEffect, useRef } from 'react'
import {View, Text, StyleSheet, Linking, AppState} from 'react-native'

import {Camera, CameraView} from 'expo-camera'
import {SafeAreaView} from 'react-native-safe-area-context'

import Overlay from './Overlay'

const Index = () =>{
    const qrlock = useRef(false)
    const appState = useRef(AppState.currentState)

    useEffect(() =>{
        const subscription = AppState.addEventListener("change", (nextAppState) => {
            if(
                appState.current.match(/inactive|background/) &&
                nextAppState === 'active'
            ){
                qrlock.current = false
            }
            appState.current = nextAppState
        })

        return () => {
            subscription.remove()
        }

    },[])

    return(
        <SafeAreaView style={StyleSheet.absoluteFillObject}>
            <CameraView 
                style={StyleSheet.absoluteFillObject} 
                facing='back' 
                onBarcodeScanned={({data}) => {
                    if(data && !qrlock.current){
                        qrlock.current = false
                        setTimeout(async () =>{
                            await Linking.openURL(data);
                        }, 500)
                    }
            }}/>
            <Overlay/>
        </SafeAreaView>
    )
}

export default Index