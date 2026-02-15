import React from "react"
import { StyleSheet, Text, TouchableOpacity, View } from "react-native"
import {SafeAreaView} from 'react-native-safe-area-context'
import {useCameraPermissions} from 'expo-camera'
import { Link } from "expo-router"

const Index = () => {
    const [permission, requestPermission] = useCameraPermissions()
    const isPermissionGranted = Boolean(permission?.granted)
    return(
        <SafeAreaView style={styles.conteiner}>
            <Text style={styles.title}>Qr code scanner</Text>
            <View style={{gap:20}}>
            
            {!isPermissionGranted && (
                <TouchableOpacity onPress={requestPermission}>
                    <Text style={styles.button}>Permitir acesso</Text>
                </TouchableOpacity>
            )}

                <Link href={"/scanner"} asChild>
                    <TouchableOpacity disabled={!isPermissionGranted}>
                        <Text style={[styles.button, {opacity: isPermissionGranted ? 1 : 0.5 }]}>Código de verificação</Text>
                    </TouchableOpacity>                
                </Link>
            </View>
        </SafeAreaView>
    )
}

export default Index;

const styles = StyleSheet.create({
    conteiner:{
        flex:1,
        alignItems: 'center',
        justifyContent: 'space-around',
        paddingVertical: 80
    },
    title:{
        color: 'black',
        fontSize: 40
    },
    button:{
        color: 'blue',
        fontSize: 20,
        textAlign: 'center'
    }
})