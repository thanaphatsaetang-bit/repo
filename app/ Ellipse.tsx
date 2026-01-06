import { View,Text,Button,StyleSheet,TextInput } from "react-native";
import { useState } from "react";

export default function Ellipse (){

    const [area, setarea] = useState(0)
    const [a,seta] = useState(0)
    const [b,setb] = useState(0)


 function Ellipse (){
    var result = 3.14 * a * b
    setarea(result)
  }




return (
<View style={styles.box}>
    <Text style={styles.texTitle}>คำนวณหาพื้นที่วงรี</Text>
          

    <Text>รัศมีแกนยาว = {a}</Text>
    <Text>รัศมีแกนสั้น = {b}</Text>
    <Text>พื้นที่วงรี = {area}</Text>

        <TextInput style={styles.textIinput} placeholder="กรุณากรอกรัศมีครึ่งนึงของแกนยาว" value={a.toString()}  onChangeText={(a) => seta(Number(a))}/>
        <TextInput style={styles.textIinput} placeholder="กรุณากรอกรัศมีครึ่งนึงของแกนตั้ง" value={b.toString()}  onChangeText={(b) => setb(Number(b))}/>

 <Button title="คำนวณ" onPress={() => Ellipse()}/>
</View>
      )
}

const styles =StyleSheet.create ({
     box:{
         flex: 1, 
         backgroundColor:"white",
         justifyContent:"center",
         alignItems:"center",
         gap:20
     },
     texTitle:{
        fontSize:22,
        fontWeight:"700",
        color:"dark"
     },
     textIinput:{
        borderWidth:1,
        borderColor:"gray",
        borderRadius:10,
        width:"80%"

     }
     
 })