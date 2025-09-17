import React, { useState } from "react";
import { View, Text, TextInput, StyleSheet, Pressable, ActivityIndicator } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
// Importa todas as fontes aqui
import {
useFonts,
EpundaSlab_300Light,
EpundaSlab_600SemiBold,
EpundaSlab_700Bold,
} from "@expo-google-fonts/epunda-slab";
import { GreatVibes_400Regular } from "@expo-google-fonts/great-vibes";

export default function LoginScreen() {
const router = useRouter();
const [email, setEmail] = useState("");
const [senha, setSenha] = useState("");
const maxEmailLength = 40;
const maxSenhaLength = 16;
const [mostrarSenha, setMostrarSenha] = useState(false); // 👈 novo state


// Carrega todas as fontes juntas
const [fontsLoaded] = useFonts({
    EpundaSlab_300Light,
    EpundaSlab_600SemiBold,
    EpundaSlab_700Bold,
    GreatVibes_400Regular,
});

if (!fontsLoaded) {
    // Enquanto as fontes não carregarem, mostra loading
    return <ActivityIndicator size="large" style={{ flex: 1, justifyContent: "center" }} />;
}

return (
    <View style={styles.container}>
      {/* Botão de voltar */}
    
    <Pressable style={styles.backButton} onPress={() => router.push("/")}>
        <Ionicons name="arrow-back" size={24} color="#B3B792" />
    </Pressable>

      {/* Subtítulo */}
    <Text style={styles.subtitle}>Coffeeroute</Text>

      {/* Título */}
    <Text style={styles.title}>Login</Text>

      {/* Inputs */}
    <TextInput style={styles.input} 
    placeholder="email" 
    placeholderTextColor="#555"
    maxLength={maxEmailLength}
    value={email}
    onChangeText={setEmail}
    keyboardType="email-address"
    autoCapitalize="none" />

{/* Campo senha com botão de visualizar */}
    <View style={styles.inputContainer}>
    <TextInput
    style={styles.inputSenha}
    placeholder="senha"
    placeholderTextColor="#555"
    secureTextEntry={!mostrarSenha}
    maxLength={maxSenhaLength}
    value={senha}
    onChangeText={setSenha}
/>
    <Pressable onPress={() => setMostrarSenha(!mostrarSenha)}>
    <Ionicons
    name={mostrarSenha ? "eye-off" : "eye"}
    size={22}
    color="#4B2E1D"
    />
    </Pressable>
</View>

    {/* Esqueci minha senha */}
<Pressable onPress={() => console.log("Recuperar senha")}>
    <Text style={styles.forgotPassword}>Esqueci minha senha</Text>
</Pressable>
    
      {/* Botão Entrar */}
    <Pressable style={({ pressed }) => [
            styles.button,
            pressed && styles.button,
        ]}onPress={() => router.push("/perfil")}
        >
        <Text style={styles.buttonText}>Entrar</Text>
    </Pressable>
    </View>

);
}

const styles = StyleSheet.create({
container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "flex-start",
    justifyContent: "center",
    paddingHorizontal: 30,
},
backButton: {
    position: "absolute",
    top: 40,
    left: 20,
    padding: 5,
    width: 200,
},
subtitle: {
    fontSize: 19,
    color: "#000",
    marginBottom: -25,
    marginLeft: 102,
    fontFamily: "GreatVibes_400Regular"
},
title: {
    fontSize: 70,
    fontWeight: "bold",
    color: "#000",
    marginBottom: 30,
    fontFamily: "EpundaSlab_600SemiBold",
    
},
input: {
    width: "100%",
    backgroundColor: "rgba(179,183,146,0.85)", // cor B3B792 com opacidade
    borderRadius: 10,
    padding: 12,
    marginBottom: 15,
},
button: {
    width: "100%",
    backgroundColor: "#90553C",
    borderRadius: 10,
    padding: 15,
    alignItems: "center",
    marginTop: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5, // sombra no Android
},
buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
},

forgotPassword: {
    alignSelf: "center",
    color: "#90553C",
    fontSize: 14,
    marginBottom: 10,
    fontFamily: "EpundaSlab_300Light",
    textAlign: "center",
},

inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
    backgroundColor: "rgba(179,183,146,0.85)", 
    borderRadius: 10,
    paddingHorizontal: 10,
    marginBottom: 15,
},

inputSenha: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 16,
},

});