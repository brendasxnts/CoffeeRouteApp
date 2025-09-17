
import React from "react";
import { View, Text, StyleSheet, Image, FlatList, Pressable, ActivityIndicator } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import {
useFonts,
VendSans_400Regular,
} from "@expo-google-fonts/vend-sans";
import { Lora_400Regular } from "@expo-google-fonts/lora";

const ProfileScreen = () => {
const router = useRouter();
const [fontsLoaded] = useFonts({Lora_400Regular});

if (!fontsLoaded) {
    // Enquanto as fontes não carregarem, mostra loading
    return <ActivityIndicator size="large" style={{ flex: 1, justifyContent: "center" }} />;
}

  // Mock de dados até conectar com o banco
const user = {
    name: "Brenda Santos",
    profilePic: require("./foto1.png"), // substitui por uma imagem temporária
    stats: {
    cafesVisited: 12,
    reviews: 7,
    favorites: 5,
    },
    cafes: [
    {
        id: "1",
        name: "Café do Centro",
        date: "12/08/2025",
        hearts: 4,
    },
    {
        id: "2",
        name: "Mocha House",
        date: "20/08/2025",
        hearts: 5,
    },
    ],
};

const renderCafe = ({ item }: any) => (
    <View style={styles.cafeBox}>
    <Text style={styles.cafeName}>{item.name}</Text>
    <Text style={styles.cafeDate}>{item.date}</Text>
    <Text style={styles.cafeHearts}>{"❤️".repeat(item.hearts)}</Text>
    </View>
);

return (
    <View style={styles.container}>

    {/* Header */}
    <View style={styles.header}>
        {/* Botões do topo */}
        <View style={styles.topButtons}>
        <Pressable
            style={styles.roundButton}
            onPress={() => router.push("/explorar")}
        >
            <Ionicons name="map-outline" size={22} color="black" />
        </Pressable>

        <Pressable
            style={styles.roundButton}
            onPress={() => router.push("/settings")}
        >
            <Ionicons name="settings-outline" size={22} color="black" />
        </Pressable>
        </View>
    </View>

    {/* Foto de perfil */}
    <View style={styles.profilePicContainer}>
        <Image source={user.profilePic} style={styles.profilePic} />
    </View>

    {/* Nome */}
    <Text style={styles.userName}>{user.name}</Text>

    {/* Estatísticas */}
    <View style={styles.statsContainer}>
        <View style={styles.statBox}>
        <Text style={styles.statNumber}>{user.stats.cafesVisited}</Text>
        <Text style={styles.statLabel}>Cafeterias Visitadas</Text>
        </View>
        <View style={styles.statBox}>
        <Text style={styles.statNumber}>{user.stats.reviews}</Text>
        <Text style={styles.statLabel}>Avaliações</Text>
        </View>
        <View style={styles.statBox}>
        <Text style={styles.statNumber}>{user.stats.favorites}</Text>
        <Text style={styles.statLabel}>Favoritas</Text>
        </View>
    </View>

    {/* Lista de Cafeterias */}
    <FlatList
        data={user.cafes}
        keyExtractor={(item) => item.id}
        renderItem={renderCafe}
        contentContainerStyle={styles.cafesList}
    />
    </View>
);
};

const styles = StyleSheet.create({
container: {
    flex: 1,
    backgroundColor: "#fff",
},
header: {
    height: 150,
    backgroundColor: "#BF9147",
    justifyContent: "flex-start",
    paddingTop: 40,
    paddingHorizontal: 20,
},
topButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
},
roundButton: {
    backgroundColor: "#E5D2B8",
    padding: 10,
    borderRadius: 25,
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 3,
},
profilePicContainer: {
    alignItems: "center",
    marginTop: -60, // metade da foto "saindo" do header
},
profilePic: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 3,
    borderColor: "#fff",
},
userName: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    marginTop: 9,
    fontFamily: "Lora_400Regular",
},
statsContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 15,
    paddingHorizontal: 20,
},
statBox: {
    alignItems: "center",
},
statNumber: {
    fontSize: 18,
    fontWeight: "bold",
},
statLabel: {
    fontSize: 13,
    color: "rgba(0,0,0,0.65)", // 65% opacidade
    textAlign: "center",
},
cafesList: {
    marginTop: 20,
    paddingHorizontal: 20,
},
cafeBox: {
    backgroundColor: "#BF9147",
    borderWidth: 1,
    borderColor: "#4B2E1D",
    borderRadius: 10,
    padding: 12,
    marginBottom: 15,
    alignItems: "center",
},
cafeName: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#fff",
},
cafeDate: {
    fontSize: 12,
    color: "rgba(255,255,255,0.8)",
    marginTop: 4,
},
cafeHearts: {
    fontSize: 14,
    marginTop: 6,
},
});

export default ProfileScreen;
