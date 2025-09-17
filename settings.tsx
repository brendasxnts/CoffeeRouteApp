import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, Image } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons"; // Ícones do Expo

export default function SettingsScreen() {
    const router = useRouter();

return (
    <View style={styles.container}>
      {/* Header */}
    <View style={styles.header}>
        <Image
          source={{ uri: "https://i.pravatar.cc/150" }} // foto de perfil fake
        style={styles.profilePic}
        />
        <Text style={styles.username}>Brenda Santos</Text>
    </View>

      {/* Opções */}
    <View style={styles.menu}>
        <TouchableOpacity style={styles.option}>
        <Text style={styles.optionText}>Alterar senha</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.option}>
        <Text style={styles.optionText}>Alterar foto</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.option}
            onPress={() => router.push("/support")}
            >
        <Text style={styles.optionText}>Ajuda e Suporte</Text>
        </TouchableOpacity>

        <TouchableOpacity
        style={styles.option}
          onPress={() => router.push("/")} // volta pra Index
        >
        <Text style={[styles.optionText, { color: "#4B2E1D" }]}>Sair</Text>
        </TouchableOpacity>
    </View>

{/* Botão de voltar com seta */}
    <TouchableOpacity
        style={[styles.fab, styles.leftFab]}
        onPress={() => router.push("/perfil")} // volta para aba de perfil
    >
        <Ionicons name="arrow-back" size={28} color="#fff" />
    </TouchableOpacity>
    </View>
);
}

const styles = StyleSheet.create({
container: {
    flex: 1,
    backgroundColor: "#E5D2B8",
},
header: {
    backgroundColor: "#E5D2B8",
    flexDirection: "row",
    alignItems: "center",
    padding: 30,
    // sombra iOS
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    // sombra Android
    elevation: 5,
},
profilePic: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 15,
},
username: {
    fontSize: 18,
    fontWeight: "600",
    color: "#333",
},
menu: {
    marginTop: 30, // deixa as opções mais para baixo
    paddingHorizontal: 20,
},
option: {
    paddingVertical: 15,
},
optionText: {
    fontSize: 18,
    color: "#4B2E1D",
},
fab: {
    position: "absolute",
    bottom: 20,
    width: 55,
    height: 55,
    borderRadius: 28,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#90553C", // cor do botão voltar
    elevation: 5,
},
leftFab: {
    left: 20,
},
});