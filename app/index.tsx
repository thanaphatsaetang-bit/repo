import { View,Text,Button,StyleSheet } from "react-native";
import { useRouter } from "expo-router";

export default function App(){

    const router = useRouter()

    return (
        <View style={styles.box}>
            <Text style={styles.texTitle}>HOME</Text>
            <Button title="ไปหน้า คำนวณพื้นที่สี่เหลี่ยม" onPress={() => router.navigate('/rectangle')}/>
            <Button title="ไปหน้า คำนวณหาค่าพื้นที่วงรี" onPress={() => router.navigate('/ Ellipse')}/>
        </View>
    )
}

    

const styles =StyleSheet.create ({
    box:{
        flex: 1, 
        backgroundColor:"pink",
        justifyContent:"center",
        alignItems:"center",
        gap:15
    },
    texTitle:{
       fontSize:22,
       fontWeight:"700",
       color:"white"
    },
    

    
})