
import { View, Text, StyleSheet, Pressable, Image, Button, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { useEffect } from 'react';
import {
useFonts,
VendSans_400Regular, VendSans_500Medium
} from "@expo-google-fonts/vend-sans";
import { Lora_400Regular } from "@expo-google-fonts/lora";

export default function HomeScreen() {
const router = useRouter();   //Router é para poder passear de aba para aba no celular

const [fontsLoaded] = useFonts({
    VendSans_400Regular, Lora_400Regular, VendSans_500Medium
});

if (!fontsLoaded) {
    // Enquanto as fontes não carregarem, mostra loading
    return <ActivityIndicator size="large" style={{ flex: 1, justifyContent: "center" }} />;
}


return (
    <View style={styles.container}>
      {/* Espaço para a logo */}
        <Image source={require("./logo1.png")} style={styles.logo} />

        <Text style={styles.subtitle}>
        Descubra novas cafeterias na sua região!
        </Text>

{/* botão entrar com google */}
    <Pressable
        style={({ pressed }) => [
        styles.googleButton,
        pressed ? styles.buttonPressed : null,
]}
>
        <Text style={styles.buttonText}>Entrar com Google</Text>
    </Pressable>

    <Pressable
    onPress={() => router.push("/login")}
        style={styles.loginButton}
        >
        <Text style={styles.buttonText}>Entrar</Text>
    </Pressable>

     {/* Link Cadastre-se */}
    <Pressable
    onPress={() => router.push("/cadastro")}
        style={styles.signupContainer}
    >
        <Text style={styles.signupText}>
        <Text style={styles.signupQuestion}>Ainda não tem conta? </Text>
        <Text style={styles.signupAction}>CADASTRE-SE!</Text>
        </Text>
    </Pressable>
    </View>
);
}

const styles = StyleSheet.create({
container: {
    flex: 1,
    justifyContent: 'flex-start', // joga o conteúdo mais para cima
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#ffffffff',
},

logo: {
    width: 350,
    height: 350,
    resizeMode: "contain",
    marginTop: 60,      // empurra a logo um pouco pra baixo da barra do topo
    marginBottom: 2,    // deixa o subtítulo mais próximo
},

subtitle: {
    fontSize: 16,
    color: '#000000',
    marginBottom: 40,
    textAlign: 'center',
    fontWeight: '600',
    fontFamily: "VendSans_500Medium",
},

//Botão do Google
googleButton: {
    backgroundColor: '#BF9147',
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 8,
    width: 280, // largura fixa (ou o mesmo valor que o botão do Google)
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 4,
},

//Botão Entrar
// Botão Entrar
loginButton: {
    backgroundColor: '#90553C',
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 8,
    width: 280,
    marginBottom: 40,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 4,
    marginTop: 16,
},

buttonPressed: {
    opacity: 0.85,
},

buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
},
// Texto Cadastre-se
signupContainer: {
    marginTop: "auto", // joga pro final da tela
    marginBottom: 30,
},
signupText: {
    fontSize: 16,
    textAlign: 'center',
},
signupQuestion: {
    color: '#809671',
    fontWeight: '600',
    fontFamily: "Lora_400Regular"
},
signupAction: {
    color: '#90553C',
    fontWeight: '700',
    fontFamily: "VendSans_400Regular",
},
});