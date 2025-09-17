
import React, { useState } from "react";
import { View, Text, TextInput, StyleSheet, Pressable, SafeAreaView, ActivityIndicator } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import {
useFonts,
EpundaSlab_300Light,
EpundaSlab_600SemiBold,
EpundaSlab_700Bold,
} from "@expo-google-fonts/epunda-slab";
import { GreatVibes_400Regular } from "@expo-google-fonts/great-vibes";

export default function CadastroScreen() {
const [nome, setNome] = useState("");
const [sobrenome, setSobrenome] = useState("");
const [email, setEmail] = useState("");
const [senha, setSenha] = useState("");
const [confirmarSenha, setConfirmarSenha] = useState("");
const router = useRouter();

//mostrar senha
const [mostrarSenha, setMostrarSenha] = useState(false);
const [mostrarConfirmarSenha, setMostrarConfirmarSenha] = useState(false);

  // Limites de caracteres
const maxNomeLength = 20;
const maxEmailLength = 40;
const maxSenhaLength = 16;

  // Verificação se senha é diferente
const senhaDiferente =
    confirmarSenha.length > 0 && senha !== confirmarSenha;

  // Função para permitir apenas letras (sem números)
const apenasLetras = (text: string) => {
    return text.replace(/[^a-zA-ZÀ-ÿ\s]/g, ""); // mantém apenas letras e espaços
};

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
    
<SafeAreaView style={styles.container}>
{/* seta de voltar */}
<Pressable style={styles.backButton} onPress={() => router.push("/")}>
    <Ionicons name="arrow-back" size={24} color="#B3B792" />
</Pressable>

<View style={styles.formContainer}> {/* inicio da view que tem os labels e inputs */}
{/* Subtítulo */}
<Text style={styles.subtitle}>Coffeeroute</Text>
<Text style={styles.title}>Cadastro</Text>

{/* Nome */}
    <Text style={styles.label}>Nome</Text>
{/* <Text style={{ fontSize: 18, color: "red" }} */}
    <TextInput
        style={styles.input}
        maxLength={maxNomeLength}
        value={nome}
        onChangeText={(text) => setNome(apenasLetras(text))}
        placeholder="Digite seu nome"
        placeholderTextColor= "#ffffff"
            
    />

{/* Sobrenome */}
<Text style={styles.label}>Sobrenome</Text>
    <TextInput
        style={styles.input}
        maxLength={maxNomeLength}
        value={sobrenome}
        onChangeText={(text) => setSobrenome(apenasLetras(text))}
        placeholder="Digite seu sobrenome"
        placeholderTextColor= "#ffffff"
    />

{/* Email */}
<Text style={styles.label}>E-mail</Text>
    <TextInput
        style={styles.input}
        maxLength={maxEmailLength}
        value={email}
        onChangeText={setEmail}
        placeholder="Digite seu e-mail"
        placeholderTextColor= "#ffffff"
        keyboardType="email-address"
        autoCapitalize="none"
    />

      {/* Senha */}
<Text style={styles.label}>Senha</Text>
<View style={styles.inputContainer}>
    <TextInput
    style={styles.inputSenha}
    secureTextEntry={!mostrarSenha}
    maxLength={maxSenhaLength}
    value={senha}
    onChangeText={setSenha}
    placeholder="Digite sua senha"
    placeholderTextColor="#ffffff"
    />
    <Pressable onPress={() => setMostrarSenha(!mostrarSenha)}>
    <Ionicons
        name={mostrarSenha ? "eye-off" : "eye"}
        size={22}
        color="#4B2E1D"
    />
    </Pressable>
</View>


      {/* Confirmar Senha */}
<Text style={styles.label}>Confirmar Senha</Text>
<View style={styles.inputContainer}>
    <TextInput
    style={[styles.inputSenha, senhaDiferente && styles.inputErro]}
    secureTextEntry={!mostrarConfirmarSenha}
    maxLength={maxSenhaLength}
    value={confirmarSenha}
    onChangeText={setConfirmarSenha}
    placeholder="Confirme sua senha"
    placeholderTextColor="#ffffff"
    />
    <Pressable onPress={() => setMostrarConfirmarSenha(!mostrarConfirmarSenha)}>
    <Ionicons
        name={mostrarConfirmarSenha ? "eye-off" : "eye"}
        size={22}
        color="#4B2E1D"
    />
    </Pressable>
</View>

{senhaDiferente && (
<Text style={styles.erroTexto}>As senhas não coincidem</Text>
)}

{/* Botões rodapé */}
<View style={styles.footer}>
    <Pressable
    style={({ pressed }) => [
    styles.button,
    pressed && styles.buttonPressed,]}
    onPress={() => router.push("/perfil")}
>
    <Text style={styles.buttonText}>Cadastrar</Text>
</Pressable>
</View>     {/* fim da view que tem os botoes de rodape */}
</View>
</SafeAreaView>
);
}


const styles = StyleSheet.create({
container: {
    justifyContent: "center", // mantém inputs em cima e footer embaixo
    flex: 1,
    backgroundColor: "#ffffff", //cor do fundo
    paddingHorizontal: 20,
    paddingTop: 60, // empurra os inputs mais para baixo
    
},

formContainer: {
    width: "100%",
    marginTop: 50, // empurra os inputs e labels para baixo
    alignItems: "center",
},

label: {//nome em cima de cada input
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 4,
    color: "#000000ff",
    maxWidth: 340,
    width: "100%",
},
input: { //caixa  para escrever
    borderRadius: 15,
    padding: 10,
    marginBottom: 16,
    fontSize: 16,
    backgroundColor: "#E3B160",
    width: "100%", //define que sempre vai ficar proporcional em cada celular
    maxWidth: 340,
    opacity: 0.60 //mas não ultrapando esse tamanho
},
inputErro: { //quando a confirmaçao de senha ta diferente de senha
    borderColor: "red",
},
erroTexto: {
    color: "red",
    marginBottom: 16,
    borderWidth: 1,
},

footer: {
    justifyContent: "center",
    alignItems: "center",
    marginTop: "auto",
    paddingBottom: 10,
    marginBottom: 35,
},

button: {
    backgroundColor: "#90553C",
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 15,
    alignItems: "center",
},

buttonPressed: {
    opacity: 0.85,
},
buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
},

inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#E3B160",
    borderRadius: 15,
    paddingHorizontal: 10,
    marginBottom: 16,
    opacity: 0.60,
    maxWidth: 340,
    width: "100%",
},
inputSenha: {
    flex: 1,
    fontSize: 16,
    paddingVertical: 10,
    color: "#000",
},

backButton: {
    position: "absolute",
    top: 40,
    left: 20,
    padding: 5,
    width: 200,
},

title: {
    fontSize: 60,
    fontWeight: "bold",
    color: "#000",
    marginBottom: 30,
    fontFamily: "EpundaSlab_600SemiBold",
    
},

subtitle: {
    fontSize: 19,
    color: "#000",
    marginBottom: -25,
    marginLeft: 140,
    fontFamily: "GreatVibes_400Regular"
},
});
