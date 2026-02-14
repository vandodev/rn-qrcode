import React from "react"
import { StyleSheet, Text, TouchableOpacity, View } from "react-native"
import {SafeAreaView} from 'react-native-safe-area-context'

const Index = () => {
   
    return(
        <SafeAreaView style={styles.conteiner}>
            <Text style={styles.title}>Qr code scanner</Text>
            <View style={{gap:20}}>
                <TouchableOpacity>
                    <Text style={styles.button}>Permitir acesso</Text>
                </TouchableOpacity>             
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