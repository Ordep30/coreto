import React, { useState, useCallback } from 'react';
import {
  View, Text, FlatList, StyleSheet,
  TouchableOpacity, ScrollView
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { getEventos, getEventosPorTipo } from '../database/db';
import EventoCard from '../components/EventoCard';

const TIPOS = ['Todos', 'Sarau', 'Roda de Samba', 'Batalha de Rap', 'Show', 'Outro'];

export default function FeedScreen({ navigation }) {
  const [eventos, setEventos] = useState([]);
  const [filtro, setFiltro] = useState('Todos');

  // Recarrega os eventos sempre que a tela ganhar foco
  useFocusEffect(
    useCallback(() => {
      carregarEventos();
    }, [filtro])
  );

  function carregarEventos() {
    if (filtro === 'Todos') {
      setEventos(getEventos());
    } else {
      setEventos(getEventosPorTipo(filtro));
    }
  }

  return (
    <View style={styles.container}>
      {/* Filtros por tipo */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.filtroScroll}
        contentContainerStyle={styles.filtroContainer}
      >
        {TIPOS.map((tipo) => (
          <TouchableOpacity
            key={tipo}
            style={[styles.filtroBotao, filtro === tipo && styles.filtroAtivo]}
            onPress={() => setFiltro(tipo)}
          >
            <Text style={[styles.filtroTexto, filtro === tipo && styles.filtroTextoAtivo]}>
              {tipo}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Lista de eventos */}
      <FlatList
        data={eventos}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <EventoCard
            evento={item}
            onPress={() => navigation.navigate('Detalhe', { evento: item })}
          />
        )}
        ListEmptyComponent={
          <Text style={styles.vazio}>Nenhum evento cadastrado ainda.</Text>
        }
        contentContainerStyle={{ paddingTop: 12, paddingBottom: 20 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  filtroScroll: {
    maxHeight: 56,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  filtroContainer: {
    paddingHorizontal: 12,
    alignItems: 'center',
    gap: 8,
  },
  filtroBotao: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#ccc',
    backgroundColor: '#fff',
  },
  filtroAtivo: {
    backgroundColor: '#7C3AED',
    borderColor: '#7C3AED',
  },
  filtroTexto: {
    fontSize: 13,
    color: '#555',
  },
  filtroTextoAtivo: {
    color: '#fff',
    fontWeight: '600',
  },
  vazio: {
    textAlign: 'center',
    marginTop: 60,
    color: '#aaa',
    fontSize: 15,
  },
});
