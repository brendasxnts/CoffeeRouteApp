import React, { useState } from "react";
import {View, Text, TextInput, StyleSheet, Pressable, KeyboardAvoidingView, Platform, ActivityIndicator} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import {
useFonts,
VendSans_400Regular, VendSans_500Medium
} from "@expo-google-fonts/vend-sans";
import { Lora_400Regular } from "@expo-google-fonts/lora";

export default function SupportScreen() {
const router = useRouter();
const [mensagem, setMensagem] = useState("");
const maxLength = 500; // limite de caracteres

const [fontsLoaded] = useFonts({
    VendSans_400Regular, Lora_400Regular, VendSans_500Medium
});

if (!fontsLoaded) {
    // Enquanto as fontes não carregarem, mostra loading
    return <ActivityIndicator size="large" style={{ flex: 1, justifyContent: "center" }} />;
}

return (
    <KeyboardAvoidingView
    style={styles.container}
    behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      {/* Texto de instrução */}
    <Text style={styles.instruction}>
        Relate um problema ou solicite ajuda, iremos te dar um retorno em breve!
    </Text>

      {/* Caixa de input grande */}
    <TextInput
        style={styles.input}
        multiline
        maxLength={maxLength}
        placeholder="Descreva aqui..."
        placeholderTextColor="#999"
        value={mensagem}
        onChangeText={setMensagem}
        scrollEnabled={true} // habilita rolagem dentro do input
    />
    <Text style={styles.charCount}>
        {mensagem.length}/{maxLength}
    </Text>

      {/* Botões inferiores */}
    <View style={styles.footer}>
        {/* Voltar */}
        <Pressable onPress={() => router.push("/perfil")}>
        <Ionicons name="arrow-back" size={28} color="#4B2E1D" />
        </Pressable>

        {/* Enviar */}
        <Pressable
        style={styles.sendButton}
        onPress={() => console.log("Mensagem enviada:", mensagem)}
        >
        <Text style={styles.sendButtonText}>Enviar</Text>
        </Pressable>
    </View>
    </KeyboardAvoidingView>
);
}

const styles = StyleSheet.create({
container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 20,
    justifyContent: "flex-start",
},
instruction: {
    fontSize: 16,
    textAlign: "center",
    color: "#4B2E1D",
    marginBottom: 20,
    fontFamily: "VendSans_500Medium",
},
input: {
    height: 150, // altura fixa, menor que antes
    borderColor: "#ccc",
    borderWidth: 1,
    borderRadius: 10,
    padding: 15,
    textAlignVertical: "top", // garante que o texto comece de cima
    fontSize: 15,
    backgroundColor: "#fafafa",
},
charCount: {
    fontSize: 12,
    color: "#999",
    textAlign: "right",
    marginTop: 5,
},
footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 20,
    marginBottom: 20, 
},

sendButton: {
    backgroundColor: "#90553C",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
},
sendButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
},
});
