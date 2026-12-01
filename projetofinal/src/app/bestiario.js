import { useState, useEffect } from "react";
import {
  Button,
  StyleSheet,
  Text,
  TextInput,
  FlatList,
  View,
  TouchableOpacity,
  ScrollView,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Stack } from "expo-router";

export default function Bestiario() {
  const [nome, setNome] = useState("");
  const [habitat, setHabitat] = useState("");
  const [perigo, setPerigo] = useState("");
  const [poder, setPoder] = useState("");
  const [guardaDados, setGuardaDados] = useState({});
  const [idEditando, setIdEditando] = useState(0);
  // cria um objeto chamado API, que irá guardar o link da API, para facilitar na requisição
  const API = "https://6aeb6b94ee39618d7bf84d81.mockapi.io/Monstro";
  //função buscar, onde puxa deste objeto e guarda tudo na variavel guardaDados
  async function buscar() {
    const resposta = await fetch(API);
    const dados = await resposta.json();
    setGuardaDados(dados);
  }

  //função para salvar um Monstro novo, com devidas conversões quando contém números
  async function salvar() {
    if (!nome.trim() || !habitat.trim() || !perigo.trim()) {
      Alert.alert("Os campos devem ser preenchidos!");
      return;
    } else if (perigo.trim() < 1 || perigo.trim() > 5) {
      Alert.alert("os numeros devem ser de 1 a 5!");
      return;
    }
    if (idEditando == 0) {
      await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nome: nome.trim(),
          habitat: habitat.trim(),
          perigo: parseInt(perigo),
          poder: poder.trim(),
        }),
      });
    } else {
      await fetch(API + "/" + idEditando, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nome: nome.trim(),
          habitat: habitat.trim(),
          perigo: Number(perigo),
          poder: poder.trim(),
          perigo: parseInt(perigo),
        }),
      });
      setIdEditando(0);
    }

    //limpa os campos e busca de novo os produtos novos
    setNome("");
    setHabitat("");
    setPerigo("");
    setPoder("");
    buscar();
  }

  async function excluir(id) {
    await fetch(`${API}/${id}`, {
      method: "DELETE",
    });
    setNome("");
    setHabitat("");
    setPerigo("");
    setPoder("");
    buscar();
  }
  async function editar(item) {
    setIdEditando(item.id);
    setNome(item.nome);
    setHabitat(item.habitat);
    setPerigo(String(item.perigo));
    setPoder(item.poder);
  }
  useEffect(() => {
    buscar();
  }, []);
  return (
    <SafeAreaView style={styles.tela} edges={["bottom"]}>
      <Stack.Screen options={{ title: "Bestiário" }} />
      <TextInput
        style={styles.campo}
        value={nome}
        onChangeText={setNome}
        placeholder="insira o nome do monstro"
      />
      <TextInput
        style={styles.campo}
        value={habitat}
        onChangeText={setHabitat}
        placeholder="insira o habitat do monstro"
      />
      <TextInput
        style={styles.campo}
        value={perigo}
        onChangeText={setPerigo}
        placeholder="insira o perigo do monstro de 1 a 5"
      />
      <TextInput
        style={styles.campo}
        value={poder}
        onChangeText={setPoder}
        placeholder="insira o poder do monstro"
      />
      <Button title="Salvar na API" onPress={salvar} color={"#ea00ff"} />
      <Button
        title="Excluir"
        onPress={() => excluir(idEditando)}
        color={"#00ff15"}
      />

      <FlatList
        style={styles.lista}
        data={guardaDados}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => editar(item)}>
            <Text style={styles.item}>
              {item.id} - {item.nome} - {item.habitat} - {item.perigo} -
              {item.poder}
            </Text>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    padding: 16,
    gap: 6,
  },

  campo: {
    borderWidth: 1,
    borderColor: "#D9DDE3",
    borderRadius: 12,
    padding: 12,
    fontSize: 16,
    marginBottom: 6,
  },

  erro: {
    marginTop: 16,
    color: "#B91C1C",
  },

  titulo: {
    fontSize: 16,
    fontWeight: "600",
  },
  lista: {
    flex: 1,
    marginTop: 16,
  },
  item: {
    backgroundColor: "#F1F3F6",
    borderRadius: 12,
    padding: 16,
    marginBottom: 8,
    fontSize: 15,
    color: "#111827",
  },
});
