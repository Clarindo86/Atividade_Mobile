import React, { useState } from 'react';

import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  StyleSheet,
  Image,
  ScrollView,
  FlatList,
  Switch,
  Pressable,
  Modal,
} from 'react-native';

import { StatusBar } from 'expo-status-bar';

// Filmes utilizados na galeria de destaques
const FILMES_DESTAQUE = [
  {
    id: '1',
    titulo: 'Interestelar',
    imagem:
      'https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg',
  },
  {
    id: '2',
    titulo: 'Homem-Aranha',
    imagem:
      'https://image.tmdb.org/t/p/w500/8Vt6mWEReuy4Of61Lnj5Xj704m8.jpg',
  },
  {
    id: '3',
    titulo: 'Duna: Parte Dois',
    imagem:
      'https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg',
  },
];

// Componente próprio de campo reutilizável
function CampoFormulario({
  label,
  placeholder,
  value,
  onChangeText,
  autoCapitalize = 'sentences',
}) {
  return (
    <View style={styles.campoContainer}>
      <Text style={styles.label}>{label}</Text>

      <TextInput
        style={styles.input}
        placeholder={placeholder}
        placeholderTextColor="#8190A8"
        value={value}
        onChangeText={onChangeText}
        autoCapitalize={autoCapitalize}
      />
    </View>
  );
}

// Botão próprio reutilizado por props
function BotaoAcao({ texto, onPress, secundario = false }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.botao,
        secundario && styles.botaoSecundario,
        pressed && styles.botaoPressionado,
      ]}
    >
      <Text
        style={[
          styles.textoBotao,
          secundario && styles.textoBotaoSecundario,
        ]}
      >
        {texto}
      </Text>
    </Pressable>
  );
}

export default function App() {
  const [titulo, setTitulo] = useState('');
  const [genero, setGenero] = useState('');
  const [jaAssistiu, setJaAssistiu] = useState(false);

  const [filmes, setFilmes] = useState([]);
  const [filmeSelecionado, setFilmeSelecionado] = useState(null);
  const [aviso, setAviso] = useState('');

  // Cadastro e validação dos filmes
  function adicionarFilme() {
    if (!titulo.trim() || !genero.trim()) {
      setAviso('Preencha o título e o gênero do filme.');
      return;
    }

    const novoFilme = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
      titulo: titulo.trim(),
      genero: genero.trim(),
      assistido: jaAssistiu,
    };

    setFilmes((listaAtual) => [...listaAtual, novoFilme]);

    // Limpa o formulário depois do cadastro
    setTitulo('');
    setGenero('');
    setJaAssistiu(false);
    setAviso('');
  }

  // Abre os detalhes de um filme
  function abrirDetalhes(filme) {
    setFilmeSelecionado(filme);
  }

  // Fecha os detalhes
  function fecharDetalhes() {
    setFilmeSelecionado(null);
  }

  // Exibe cada filme cadastrado
  function renderizarFilme({ item }) {
    return (
      <Pressable
        style={({ pressed }) => [
          styles.filmeCard,
          pressed && styles.botaoPressionado,
        ]}
onPress={() => {
  setFilmeSelecionado({ ...item });
}}      >
        <View style={styles.filmeInformacoes}>
          <Text style={styles.filmeTitulo}>{item.titulo}</Text>
          <Text style={styles.filmeGenero}>{item.genero}</Text>
        </View>

        <View
          style={[
            styles.statusTag,
            item.assistido
              ? styles.statusAssistido
              : styles.statusPendente,
          ]}
        >
          <Text style={styles.statusTexto}>
            {item.assistido ? 'Assistido' : 'Quero assistir'}
          </Text>
        </View>

        <Text style={styles.seta}>›</Text>
      </Pressable>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />

      <FlatList
        data={filmes}
        keyExtractor={(item) => item.id}
        renderItem={renderizarFilme}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.conteudo}
        ListHeaderComponent={
          <View>
            {/* Cabeçalho */}
            <View style={styles.cabecalho}>
              <Text style={styles.marca}>CINEBOX</Text>
              <Text style={styles.subMarca}>SUA LISTA PESSOAL DE FILMES</Text>

              <Text style={styles.tituloPrincipal}>
                Seu cinema,{'\n'}do seu jeito.
              </Text>

              <Text style={styles.descricao}>
                Organize os filmes que você já assistiu
                e aqueles que ainda quer descobrir.
              </Text>
            </View>

            {/* Galeria de destaques */}
            <Text style={styles.tituloSecao}>Filmes em destaque</Text>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              style={styles.galeria}
            >
              {FILMES_DESTAQUE.map((filme) => (
                <View key={filme.id} style={styles.cardDestaque}>
                  <Image
                    source={{ uri: filme.imagem }}
                    style={styles.poster}
                    resizeMode="cover"
                  />

                  <Text style={styles.nomeDestaque}>
                    {filme.titulo}
                  </Text>
                </View>
              ))}
            </ScrollView>

            {/* Formulário */}
            <View style={styles.formulario}>
              <Text style={styles.tituloSecao}>Adicionar filme</Text>

              <CampoFormulario
                label="Título do filme"
                placeholder="Ex.: O Poderoso Chefão"
                value={titulo}
                onChangeText={setTitulo}
              />

              <CampoFormulario
                label="Gênero"
                placeholder="Ex.: Drama, Ação, Ficção..."
                value={genero}
                onChangeText={setGenero}
              />

              <View style={styles.switchContainer}>
                <View style={styles.switchDescricao}>
                  <Text style={styles.switchTitulo}>
                    Já assisti a este filme
                  </Text>

                  <Text style={styles.switchSubtitulo}>
                    Ative caso já tenha assistido.
                  </Text>
                </View>

                <Switch
                  value={jaAssistiu}
                  onValueChange={setJaAssistiu}
                  trackColor={{
                    false: '#526078',
                    true: '#D9A441',
                  }}
                  thumbColor="#FFFFFF"
                />
              </View>

              {aviso !== '' && (
                <Text style={styles.aviso}>{aviso}</Text>
              )}

              <BotaoAcao
                texto="Adicionar à minha lista"
                onPress={adicionarFilme}
              />
            </View>

            {/* Cabeçalho da lista */}
            <View style={styles.listaCabecalho}>
              <Text style={styles.tituloSecao}>Minha coleção</Text>

              <Text style={styles.contador}>
                {filmes.length} {filmes.length === 1 ? 'filme' : 'filmes'}
              </Text>
            </View>
          </View>
        }
        ListEmptyComponent={
          <View style={styles.listaVazia}>
            <Text style={styles.listaVaziaTitulo}>
              Sua lista está vazia.
            </Text>

            <Text style={styles.listaVaziaDescricao}>
              Adicione seu primeiro filme para começar sua coleção.
            </Text>
          </View>
        }
      />

      {/* Modal com detalhes do filme */}
      <Modal
  visible={Boolean(filmeSelecionado)}
        transparent
        animationType="fade"
        onRequestClose={fecharDetalhes}
      >
        <View style={styles.modalFundo}>
          <View style={styles.modalCard}>
            <Text style={styles.modalMarca}>DETALHES DO FILME</Text>

            <Text style={styles.modalTitulo}>
              {filmeSelecionado?.titulo}
            </Text>

            <Text style={styles.modalLabel}>Gênero</Text>
            <Text style={styles.modalTexto}>
              {filmeSelecionado?.genero}
            </Text>

            <Text style={styles.modalLabel}>Situação</Text>
            <Text style={styles.modalTexto}>
              {filmeSelecionado?.assistido
                ? 'Já assisti'
                : 'Quero assistir'}
            </Text>

            <BotaoAcao
              texto="Fechar detalhes"
              onPress={fecharDetalhes}
              secundario
            />
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

// Estilização da aplicação
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0B1020',
  },

  conteudo: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 40,
  },

  cabecalho: {
    marginBottom: 28,
  },

  marca: {
    color: '#D9A441',
    fontSize: 22,
    fontWeight: '900',
    letterSpacing: 3,
  },

  subMarca: {
    color: '#8190A8',
    fontSize: 10,
    letterSpacing: 2,
    marginTop: 5,
  },

  tituloPrincipal: {
    color: '#FFFFFF',
    fontSize: 34,
    fontWeight: 'bold',
    marginTop: 28,
    lineHeight: 42,
  },

  descricao: {
    color: '#AAB6C9',
    fontSize: 14,
    lineHeight: 22,
    marginTop: 12,
  },

  tituloSecao: {
    color: '#FFFFFF',
    fontSize: 19,
    fontWeight: 'bold',
    marginBottom: 16,
  },

  galeria: {
    marginBottom: 30,
  },

  cardDestaque: {
    width: 125,
    marginRight: 14,
  },

  poster: {
    width: 125,
    height: 180,
    borderRadius: 12,
    backgroundColor: '#1A2740',
  },

  nomeDestaque: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
    marginTop: 9,
  },

  formulario: {
    backgroundColor: '#141C2F',
    padding: 18,
    borderRadius: 18,
    marginBottom: 30,
  },

  campoContainer: {
    marginBottom: 17,
  },

  label: {
    color: '#DCE4F0',
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 8,
  },

  input: {
    backgroundColor: '#202C42',
    borderWidth: 1,
    borderColor: '#34435E',
    color: '#FFFFFF',
    borderRadius: 10,
    paddingHorizontal: 13,
    height: 49,
    fontSize: 14,
  },

  switchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 17,
  },

  switchDescricao: {
    flex: 1,
    marginRight: 12,
  },

  switchTitulo: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '600',
  },

  switchSubtitulo: {
    color: '#8190A8',
    fontSize: 11,
    marginTop: 4,
  },

  aviso: {
    color: '#FF8A8A',
    fontSize: 13,
    marginBottom: 12,
  },

  botao: {
    backgroundColor: '#D9A441',
    borderRadius: 11,
    minHeight: 49,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginTop: 5,
  },

  botaoPressionado: {
    opacity: 0.75,
  },

  textoBotao: {
    color: '#111827',
    fontSize: 14,
    fontWeight: 'bold',
  },

  botaoSecundario: {
    backgroundColor: '#263650',
    marginTop: 25,
  },

  textoBotaoSecundario: {
    color: '#FFFFFF',
  },

  listaCabecalho: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  contador: {
    color: '#D9A441',
    fontSize: 13,
    fontWeight: 'bold',
    marginBottom: 16,
  },

  listaVazia: {
    backgroundColor: '#141C2F',
    borderRadius: 13,
    padding: 20,
    alignItems: 'center',
  },

  listaVaziaTitulo: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
  },

  listaVaziaDescricao: {
    color: '#8190A8',
    fontSize: 12,
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 19,
  },

  filmeCard: {
    backgroundColor: '#141C2F',
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },

  filmeInformacoes: {
    flex: 1,
    marginRight: 8,
  },

  filmeTitulo: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },

  filmeGenero: {
    color: '#8190A8',
    fontSize: 12,
    marginTop: 5,
  },

  statusTag: {
    paddingHorizontal: 9,
    paddingVertical: 6,
    borderRadius: 7,
  },

  statusAssistido: {
    backgroundColor: '#204B3A',
  },

  statusPendente: {
    backgroundColor: '#3B354A',
  },

  statusTexto: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '600',
  },

  seta: {
    color: '#D9A441',
    fontSize: 23,
    marginLeft: 8,
  },

  modalFundo: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.8)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },

  modalCard: {
    backgroundColor: '#141C2F',
    borderRadius: 20,
    width: '100%',
    padding: 24,
  },

  modalMarca: {
    color: '#D9A441',
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 2,
    marginBottom: 20,
  },

  modalTitulo: {
    color: '#FFFFFF',
    fontSize: 25,
    fontWeight: 'bold',
    marginBottom: 22,
  },

  modalLabel: {
    color: '#8190A8',
    fontSize: 12,
    marginBottom: 5,
    marginTop: 10,
  },

  modalTexto: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});