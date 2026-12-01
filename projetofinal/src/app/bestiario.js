import { useState, useEffect } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  FlatList,
  View,
  TouchableOpacity,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";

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
    setIdEditando(0);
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
      <StatusBar style="light" />
      <Stack.Screen options={{ title: "Bestiário" }} />

      <View style={styles.hudHeader}>
        <View style={styles.hudTituloArea}>
          <View style={styles.hudBarraVertical} />
          <View>
            <Text style={styles.hudSubtitulo}>CODEX DO CAÇADOR</Text>
            <Text style={styles.hudTitulo}>REGISTRO DE CRIATURAS</Text>
          </View>
        </View>
        <View style={styles.hudContador}>
          <Text style={styles.hudContadorNumero}>
            {Array.isArray(guardaDados) ? guardaDados.length : 0}
          </Text>
          <Text style={styles.hudContadorLabel}>ALVOS</Text>
        </View>
      </View>

      <View
        style={[
          styles.painelFormulario,
          idEditando !== 0 && styles.painelFormularioEditando,
        ]}
      >
        <View style={styles.painelTopo}>
          <View
            style={[
              styles.pontoStatus,
              idEditando !== 0 && styles.pontoStatusEditando,
            ]}
          />
          <Text style={styles.painelTitulo}>
            {idEditando !== 0
              ? `EDITANDO CRIATURA #${idEditando}`
              : "NOVA CRIATURA"}
          </Text>
        </View>

        <View style={styles.grupoCampo}>
          <Text style={styles.labelCampo}>NOME</Text>
          <TextInput
            style={styles.campo}
            value={nome}
            onChangeText={setNome}
            placeholder="insira o nome do monstro"
            placeholderTextColor="#6E5D60"
          />
        </View>

        <View style={styles.grupoCampo}>
          <Text style={styles.labelCampo}>HABITAT</Text>
          <TextInput
            style={styles.campo}
            value={habitat}
            onChangeText={setHabitat}
            placeholder="insira o habitat do monstro"
            placeholderTextColor="#6E5D60"
          />
        </View>

        <View style={styles.linhaCampos}>
          <View style={[styles.grupoCampo, styles.campoPerigoWrapper]}>
            <Text style={styles.labelCampo}>PERIGO (1-5)</Text>
            <TextInput
              style={styles.campo}
              value={perigo}
              onChangeText={setPerigo}
              placeholder="1 a 5"
              placeholderTextColor="#6E5D60"
            />
          </View>

          <View style={[styles.grupoCampo, styles.campoPoderWrapper]}>
            <Text style={styles.labelCampo}>PODER</Text>
            <TextInput
              style={styles.campo}
              value={poder}
              onChangeText={setPoder}
              placeholder="insira o poder do monstro"
              placeholderTextColor="#6E5D60"
            />
          </View>
        </View>

        <View style={styles.linhaBotoes}>
          <TouchableOpacity
            style={styles.botaoSalvar}
            onPress={salvar}
            activeOpacity={0.82}
          >
            <Text style={styles.botaoSalvarTexto}>Salvar na API</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.botaoExcluir}
            onPress={() => excluir(idEditando)}
            activeOpacity={0.82}
          >
            <Text style={styles.botaoExcluirTexto}>Excluir</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.divisorLista}>
        <View style={styles.divisorLinha} />
        <Text style={styles.divisorTexto}>CRIATURAS CATALOGADAS</Text>
        <View style={styles.divisorLinha} />
      </View>

      <FlatList
        style={styles.lista}
        contentContainerStyle={styles.listaConteudo}
        data={guardaDados}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => editar(item)}
            activeOpacity={0.82}
            style={[
              styles.card,
              idEditando === item.id && styles.cardSelecionado,
            ]}
          >
            <View
              style={[
                styles.cardAcentoLateral,
                (idEditando === item.id || item.perigo >= 4) &&
                  styles.cardAcentoCritico,
              ]}
            />

            <View style={styles.cardConteudo}>
              <View style={styles.cardTopo}>
                <View style={styles.cardIdentidade}>
                  <View style={styles.idBadge}>
                    <Text style={styles.idBadgeTexto}>#{item.id}</Text>
                  </View>
                  <Text style={styles.cardNome} numberOfLines={1}>
                    {item.nome}
                  </Text>
                </View>

                <Text
                  style={[
                    styles.cardAcaoHint,
                    idEditando === item.id && styles.cardAcaoHintAtivo,
                  ]}
                >
                  {idEditando === item.id ? "EDITANDO" : "EDITAR"}
                </Text>
              </View>

              <View style={styles.perigoContainer}>
                <View style={styles.barrasRow}>
                  {[1, 2, 3, 4, 5].map((nivel) => (
                    <View
                      key={nivel}
                      style={[
                        styles.barraSegmento,
                        nivel <= item.perigo
                          ? item.perigo >= 4
                            ? styles.barraSegmentoCritico
                            : styles.barraSegmentoAtivo
                          : styles.barraSegmentoInativo,
                      ]}
                    />
                  ))}
                </View>
                <Text style={styles.perigoTexto}>PERIGO {item.perigo}/5</Text>
              </View>

              <View style={styles.statsBox}>
                <View style={styles.statLinha}>
                  <Text style={styles.statLabel}>HABITAT</Text>
                  <Text style={styles.statValor} numberOfLines={1}>
                    {item.habitat}
                  </Text>
                </View>

                <View style={styles.statDivisor} />

                <View style={styles.statLinha}>
                  <Text style={styles.statLabel}>PODER</Text>
                  <Text style={styles.statValor} numberOfLines={1}>
                    {item.poder}
                  </Text>
                </View>
              </View>
            </View>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: "#080607",
    paddingHorizontal: 14,
    paddingTop: 10,
  },

  hudHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#120A0C",
    borderWidth: 1,
    borderColor: "#4A0505",
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 12,
    marginBottom: 10,
  },
  hudTituloArea: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  hudBarraVertical: {
    width: 4,
    height: 30,
    borderRadius: 2,
    backgroundColor: "#B91C1C",
  },
  hudSubtitulo: {
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 1.4,
    color: "#DC2626",
  },
  hudTitulo: {
    fontSize: 15,
    fontWeight: "800",
    letterSpacing: 0.8,
    color: "#F5EFEA",
  },
  hudContador: {
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#1D090B",
    borderWidth: 1,
    borderColor: "#7A0303",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  hudContadorNumero: {
    fontSize: 16,
    fontWeight: "900",
    color: "#FFFFFF",
  },
  hudContadorLabel: {
    fontSize: 9,
    fontWeight: "700",
    letterSpacing: 1,
    color: "#D1A3A3",
  },

  painelFormulario: {
    backgroundColor: "#110B0D",
    borderWidth: 1.5,
    borderColor: "#4F0505",
    borderRadius: 12,
    padding: 12,
    gap: 8,
  },
  painelFormularioEditando: {
    borderColor: "#DC2626",
    backgroundColor: "#170B0E",
  },
  painelTopo: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    marginBottom: 2,
  },
  pontoStatus: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#7A0303",
  },
  pontoStatusEditando: {
    backgroundColor: "#EF4444",
  },
  painelTitulo: {
    fontSize: 12,
    fontWeight: "800",
    letterSpacing: 1,
    color: "#E8DCD9",
  },

  grupoCampo: {
    gap: 3,
  },
  labelCampo: {
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 1,
    color: "#B89B9E",
    marginLeft: 2,
  },
  campo: {
    backgroundColor: "#090607",
    borderWidth: 1,
    borderColor: "#3D1216",
    borderRadius: 8,
    paddingHorizontal: 11,
    paddingVertical: 8,
    fontSize: 14,
    color: "#F5EFEA",
  },
  linhaCampos: {
    flexDirection: "row",
    gap: 8,
  },
  campoPerigoWrapper: {
    width: 104,
  },
  campoPoderWrapper: {
    flex: 1,
  },

  linhaBotoes: {
    flexDirection: "row",
    gap: 8,
    marginTop: 4,
  },
  botaoSalvar: {
    flex: 2,
    backgroundColor: "#7A0303",
    borderWidth: 1.5,
    borderColor: "#DC2626",
    borderRadius: 8,
    paddingVertical: 11,
    alignItems: "center",
    justifyContent: "center",
  },
  botaoSalvarTexto: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "800",
    letterSpacing: 1,
    textTransform: "uppercase",
  },
  botaoExcluir: {
    flex: 1,
    backgroundColor: "#1A0A0D",
    borderWidth: 1.5,
    borderColor: "#7A0303",
    borderRadius: 8,
    paddingVertical: 11,
    alignItems: "center",
    justifyContent: "center",
  },
  botaoExcluirTexto: {
    color: "#F87171",
    fontSize: 12,
    fontWeight: "800",
    letterSpacing: 0.9,
    textTransform: "uppercase",
  },

  divisorLista: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 12,
    marginBottom: 8,
  },
  divisorLinha: {
    flex: 1,
    height: 1,
    backgroundColor: "#380D11",
  },
  divisorTexto: {
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1.4,
    color: "#A67C80",
  },

  lista: {
    flex: 1,
  },
  listaConteudo: {
    paddingBottom: 16,
    gap: 10,
  },

  card: {
    flexDirection: "row",
    backgroundColor: "#120B0D",
    borderWidth: 1.5,
    borderColor: "#3E080A",
    borderRadius: 10,
    overflow: "hidden",
  },
  cardSelecionado: {
    backgroundColor: "#1D0B0E",
    borderColor: "#DC2626",
  },
  cardAcentoLateral: {
    width: 5,
    backgroundColor: "#7A0303",
  },
  cardAcentoCritico: {
    backgroundColor: "#DC2626",
  },
  cardConteudo: {
    flex: 1,
    padding: 12,
    gap: 8,
  },
  cardTopo: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
  },
  cardIdentidade: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  idBadge: {
    backgroundColor: "#7A0303",
    borderRadius: 5,
    paddingHorizontal: 7,
    paddingVertical: 2,
  },
  idBadgeTexto: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "900",
  },
  cardNome: {
    flex: 1,
    color: "#F5EFEA",
    fontSize: 16,
    fontWeight: "800",
    letterSpacing: 0.3,
  },
  cardAcaoHint: {
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 0.8,
    color: "#9E787C",
  },
  cardAcaoHintAtivo: {
    color: "#FCA5A5",
  },

  perigoContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 10,
  },
  barrasRow: {
    flex: 1,
    flexDirection: "row",
    gap: 4,
  },
  barraSegmento: {
    flex: 1,
    height: 7,
    borderRadius: 2,
    borderWidth: 1,
  },
  barraSegmentoAtivo: {
    backgroundColor: "#991B1B",
    borderColor: "#DC2626",
  },
  barraSegmentoCritico: {
    backgroundColor: "#DC2626",
    borderColor: "#F87171",
  },
  barraSegmentoInativo: {
    backgroundColor: "#1B1113",
    borderColor: "#341B1E",
  },
  perigoTexto: {
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 0.8,
    color: "#E09F9F",
  },

  statsBox: {
    backgroundColor: "#090607",
    borderWidth: 1,
    borderColor: "#2C1014",
    borderRadius: 8,
    paddingVertical: 7,
    paddingHorizontal: 10,
    gap: 5,
  },
  statLinha: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 10,
  },
  statDivisor: {
    height: 1,
    backgroundColor: "#210E11",
  },
  statLabel: {
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 0.9,
    color: "#A84A4E",
  },
  statValor: {
    flex: 1,
    textAlign: "right",
    fontSize: 13,
    fontWeight: "600",
    color: "#E5DCDA",
  },
});
