
import React, { useState } from "react";
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, TextInput } from "react-native";
import MapView from "react-native-maps";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from 'react-native-safe-area-context';


export default function ExplorarScreen() {
const router = useRouter();
const insets = useSafeAreaInsets();
const [searchQuery, setSearchQuery] = useState("");

return (
    <SafeAreaView style={styles.container}>
      {/* Cabeçalho */}
    <View style={styles.header}>
        <Text style={styles.headerTitle}>Cafeterias</Text>
    </View>

      {/* Mapa */}
    <MapView
        style={styles.map}
        initialRegion={{
        latitude: -23.55052, // Exemplo: São Paulo
        longitude: -46.633308,
        latitudeDelta: 0.05,
        longitudeDelta: 0.05,
        }}
    />

       {/* Caixa de pesquisa flutuante */}
    <View style={[styles.searchContainer, { top: 70 + insets.top }]}>
        <TextInput
        style={styles.searchBox}
        placeholder="Pesquisar cafeteria..."
        placeholderTextColor="#888"
        value={searchQuery}
        onChangeText={setSearchQuery}
        />
    </View>


      {/* Botão Perfil */}
    <TouchableOpacity
        style={[styles.fab, styles.leftFab, { bottom: 20 + insets.bottom }]}
        onPress={() => router.push("/perfil")}
    >
        <Ionicons name="person" size={28} color="#fff" />
    </TouchableOpacity>

      {/* Botão configuraçoes */}
    <TouchableOpacity
        style={[styles.fab, styles.rightFab, { bottom: 20 + insets.bottom }]}
        onPress={() => router.push("/settings")}
    >
        <Ionicons name="settings-outline" size={28} color="#fff" />
    </TouchableOpacity>
    </SafeAreaView>
);
}

const styles = StyleSheet.create({
container: {
    flex: 1,
    backgroundColor: "#F0E68C",
},
header: {
    backgroundColor: "#809671",
    paddingVertical: 15,
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#302d2dff",
},
headerTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#ffffffff",
},

searchContainer: {
    position: "absolute",
    left: 20,
    right: 20,
    zIndex: 10, // fica por cima do mapa
},

searchBox: {
    width: "100%",
    backgroundColor: "#fff",
    borderRadius: 25,
    paddingVertical: 8,
    paddingHorizontal: 16,
    fontSize: 16,
    color: "#333",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
},

map: {
    flex: 1,
},
fab: {
    position: "absolute",
    bottom: 20,
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#BF9147", // mesma cor do home
    elevation: 5,
},
leftFab: {
    left: 20,
},
rightFab: {
    right: 20,
},
});
