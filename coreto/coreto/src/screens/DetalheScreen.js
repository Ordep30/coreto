import React from 'react';
import { View, Text, StyleSheet, ScrollView, Alert, TouchableOpacity } from 'react-native';
import { deleteEvento } from '../database/db';

export default function DetalheScreen({ route, navigation }) {
  const { evento } = route.params;

  function handleDeletar() {
    Alert.alert(
      'Remover evento',
      'Tem certeza que quer remover este evento?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Remover',
          style: 'destructive',
          onPress: () => {
            deleteEvento(evento.id);
            navigation.goBack();
          },
        },
      ]
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>

        <Text style={styles.tipo}>{evento.tipo}</Text>
        <Text style={styles.titulo}>{evento.titulo}</Text>

        <View style={styles.infoBox}>
          <Text style={styles.infoLabel}>📍 Bairro</Text>
          <Text style={styles.infoValor}>{evento.bairro}</Text>

          <Text style={styles.infoLabel}>📅 Data</Text>
          <Text style={styles.infoValor}>{evento.data}</Text>

          <Text style={styles.infoLabel}>🕐 Horário</Text>
          <Text style={styles.infoValor}>{evento.horario}</Text>

          {evento.contato != '' && evento.contato != null ? (
            <View>
              <Text style={styles.infoLabel}>📞 Contato</Text>
              <Text style={styles.infoValor}>{evento.contato}</Text>
            </View>
          ) : null}

          {evento.descricao != '' && evento.descricao != null ? (
            <View>
              <Text style={styles.infoLabel}>📝 Descrição</Text>
              <Text style={styles.infoValor}>{evento.descricao}</Text>
            </View>
          ) : null}
        </View>

        <TouchableOpacity
          style={styles.btnEditar}
          onPress={() => navigation.navigate('Formulario', { evento: evento })}
        >
          <Text style={styles.btnEditarText}>✏️ Editar evento</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.btnDeletar} onPress={handleDeletar}>
          <Text style={styles.btnDeletarText}>🗑️ Remover evento</Text>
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
  },
  tipo: {
    fontSize: 13,
    color: '#7C3AED',
    fontWeight: '600',
    marginBottom: 6,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  titulo: {
    fontSize: 24,
    fontWeight: '800',
    color: '#111',
    marginBottom: 20,
  },
  infoBox: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
  },
  infoLabel: {
    fontSize: 12,
    color: '#999',
    marginTop: 10,
  },
  infoValor: {
    fontSize: 15,
    color: '#222',
    fontWeight: '500',
  },
  btnEditar: {
    backgroundColor: '#7C3AED',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 12,
  },
  btnEditarText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 15,
  },
  btnDeletar: {
    backgroundColor: '#FEE2E2',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  btnDeletarText: {
    color: '#B91C1C',
    fontWeight: '700',
    fontSize: 15,
  },
});
