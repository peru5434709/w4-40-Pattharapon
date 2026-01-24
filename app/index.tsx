import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage"

export default function Home() {
    const [value, setValue] = useState("")
    const [sportsName, setSportsName] = useState("")

    useEffect(() => {
        loadSports()
    }, [])

    async function saveSports() {
        await AsyncStorage.setItem("sports", value)
        setSportsName(value)
        setValue("")
    }

    async function loadSports() {
        const s = await AsyncStorage.getItem("sports")
        // setAnimalName(a!.toString())
        if (s == "") {
            setSportsName("")
        } else {
            setSportsName(s!)
        }
    }

    async function removeSports() {
        await AsyncStorage.removeItem("sports")
        setSportsName("")
    }

    return (
        <View style={myStyles.container}>

            <Text>
                Sports : {sportsName}
            </Text>

            <TextInput style={myStyles.input} value={value} onChangeText={setValue} />

            <TouchableOpacity onPress={saveSports} style={myStyles.button1}>
                <Text>บันทึก</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={removeSports} style={myStyles.button2}>
                <Text>ลบ</Text>
            </TouchableOpacity>
        </View>
    )
}
const myStyles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        gap: 10,
        backgroundColor:"pink"
    },
    input: {
        borderWidth: 1,
        width: "80%",
        borderRadius: 20,
        backgroundColor:"white"
    },
    button1: {
        backgroundColor:"limegreen",
        padding:8,
        borderRadius:10,
        width:100,
        alignItems:"center",
    },
    button2: {
        backgroundColor:"red",
        padding:8,
        borderRadius:10,
        width:100,
        alignItems:"center"
    }
})