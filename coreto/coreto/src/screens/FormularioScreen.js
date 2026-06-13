import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { addEvento, updateEvento } from '../database/db';

const TIPOS = ['Sarau', 'Roda de Samba', 'Batalha de Rap', 'Show', 'Outro'];

export default function FormularioScreen({ route, navigation }) {
  const eventoExistente = route.params?.evento;

  const [titulo, setTitulo] = useState(eventoExistente?.titulo || '');
  const [tipo, setTipo] = useState(eventoExistente?.tipo || 'Sarau');
  const [bairro, setBairro] = useState(eventoExistente?.bairro || '');
  const [data, setData] = useState(eventoExistente?.data || '');
  const [horario, setHorario] = useState(eventoExistente?.horario || '');
  const [descricao, setDescricao] = useState(eventoExistente?.descricao || '');
  const [contato, setContato] = useState(eventoExistente?.contato || '');

  function handleSalvar() {
    if (titulo == '' || bairro == '' || data == '' || horario == '') {
      Alert.alert('Campos obrigatórios', 'Preencha título, bairro, data e horário.');
      return;
    }

    if (eventoExistente) {
      updateEvento(eventoExistente.id, titulo, tipo, bairro, data, horario, descricao, contato);
    } else {
      addEvento(titulo, tipo, bairro, data, horario, descricao, contato);
    }

    navigation.goBack();
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>

        <Text style={styles.label}>Título *</Text>
        <TextInput
          style={styles.input}
          placeholder="Ex: Sarau do Vidigal"
          value={titulo}
          onChangeText={(text) => setTitulo(text)}
        />

        <Text style={styles.label}>Tipo de evento *</Text>
        <View style={styles.pickerContainer}>
          <Picker
            selectedValue={tipo}
            onValueChange={(itemValue) => setTipo(itemValue)}
          >
            {TIPOS.map((t) => (
              <Picker.Item key={t} label={t} value={t} />
            ))}
          </Picker>
        </View>

        <Text style={styles.label}>Bairro *</Text>
        <TextInput
          style={styles.input}
          placeholder="Ex: Lapa"
          value={bairro}
          onChangeText={(text) => setBairro(text)}
        />

        <Text style={styles.label}>Data *</Text>
        <TextInput
          style={styles.input}
          placeholder="Ex: 15/06/2025"
          value={data}
          onChangeText={(text) => setData(text)}
        />

        <Text style={styles.label}>Horário *</Text>
        <TextInput
          style={styles.input}
          placeholder="Ex: 19:00"
          value={horario}
          onChangeText={(text) => setHorario(text)}
        />

        <Text style={styles.label}>Descrição</Text>
        <TextInput
          style={[styles.input, { height: 100, textAlignVertical: 'top' }]}
          placeholder="Conte mais sobre o evento..."
          value={descricao}
          onChangeText={(text) => setDescricao(text)}
          multiline={true}
        />

        <Text style={styles.label}>Contato</Text>
        <TextInput
          style={styles.input}
          placeholder="WhatsApp, Instagram..."
          value={contato}
          onChangeText={(text) => setContato(text)}
        />

        <TouchableOpacity style={styles.btnSalvar} onPress={handleSalvar}>
          <Text style={styles.btnSalvarText}>
            {eventoExistente ? 'Salvar alterações' : 'Cadastrar evento'}
          </Text>
        </TouchableOpacity>

      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#444',
    marginBottom: 6,
    marginTop: 14,
  },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: '#111',
  },
  pickerContainer: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    overflow: 'hidden',
  },
  btnSalvar: {
    backgroundColor: '#7C3AED',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 24,
  },
  btnSalvarText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
});
