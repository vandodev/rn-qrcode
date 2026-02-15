import React from 'react'
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native"
import QRCode from "react-native-qrcode-svg"

const Generator = () =>{
    const [inputValue, setInputValue] = React.useState("")
    const [qrValue, setQrValue] = React.useState(inputValue)

    const handleInputChange = (text: string) => {
        setInputValue(text)
        setQrValue("")
    }

    const generateQrCode = () => {
        setQrValue(inputValue)
    }

    return(
        <View style={styles.container}>
            <Text>Generator</Text>
            <TextInput 
                value={inputValue}
                placeholder='Insira a URL aqui' 
                onChangeText={handleInputChange}
                style={styles.input} 
                autoCapitalize='none'
            />

            <TouchableOpacity
                onPress={generateQrCode} 
                style={{backgroundColor:'blue', padding:10, borderRadius:20, marginBottom:20}}
            >
                <Text style={{color:'white'}}>Gere um qrcode</Text>
            </TouchableOpacity>

            {qrValue ? (
                <QRCode
                    value={qrValue}
                    size={200}
                    color= "black"
                    backgroundColor='white'
                />
            ): null
            }
        </View>
    )
}

export default Generator

const styles = StyleSheet.create({
    container:{
        flex: 1 ,
        alignItems: "center",
        justifyContent: "center",
        padding: 20
    },
    input:{
        height: 40,
        borderColor: "gray", 
        marginBottom: 10,
        borderWidth:1,
        paddingHorizontal: 10,
        width: "100%",
    }
})