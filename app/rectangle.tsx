 import { View,Text,Button,StyleSheet,TextInput } from "react-native";
import { useState } from "react";
import { useRouter } from "expo-router";

 export default function Rectangle(){

  const router = useRouter()

  const [area, setarea] = useState(0)
  const [width,setwidth] = useState(0)
  const [length,setlength] = useState(0)

  function rectangcal(){
    var result = width * length
    setarea(result)
  }

     return (
         <View style={styles.box}>
             <Text style={styles.texTitle}>คำนวณพื้นที่สี่เหลี่ยม</Text>
          

             <Text>ความกว้าง คือ {width} ซม.</Text>
             <Text>ความยาว คือ {length} ซม.</Text>
             <Text>พื้นที่สี่เหลี่ยม คือ {area} ตร.ซม.</Text>

           <TextInput style={styles.textIinput} placeholder="กรุณากรอกความกว้าง" value={width.toString()} onChangeText={(w) => setwidth(Number(w))}/>
           <TextInput style={styles.textIinput} placeholder="กรุณากรอกความยาว" value={length.toString()} onChangeText={(l) => setlength(Number(l))}/>

           <Button title="คำนวณ" onPress={() => rectangcal()}/>

             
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