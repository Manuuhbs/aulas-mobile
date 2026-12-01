import { StatusBar } from "expo-status-bar";
import {
  StyleSheet,
  Text,
  View,
  Button,
  Image,
  ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Link, Stack } from "expo-router";
export default function Inicio() {
  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen options={{ title: "Projeto Final" }} />
      <View style={styles.retangulos}>
        <Link href="/bestiario" style={styles.link}>
          Bestiário
        </Link>
      </View>
      <StatusBar style="auto" />
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000000e8",
    justifyContent: "center",
  },
  circulo: {
    width: 50,
    height: 50,
    borderRadius: 90,
    backgroundColor: "#0c7678",
  },
  secaoUm: {
    paddingTop: 50,
    flexDirection: "row",
    margin: 10,
    gap: 10,
  },
  secaoTextos: {
    flexDirection: "column",
  },
  batatasMacias: {
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#36b3b5",
    flexDirection: "column",
    height: 70,
    borderRadius: 10,
    margin: 10,
  },
  botao: {
    marginTop: 10,
    alignItems: "center",
  },
  retangulos: {
    height: 60,
    backgroundColor: "#7a0303",
    borderRadius: 10,
    margin: 10,
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
  },
  imagem: {
    height: 100,
    width: 100,
  },
  imagens: {
    flexDirection: "row",
    gap: 10,
    justifyContent: "center",
  },
});
