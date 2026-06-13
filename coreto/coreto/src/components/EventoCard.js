import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

// Cores por tipo de evento
const TIPO_CORES = {
  Sarau: '#7C3AED',
  'Roda de Samba': '#B45309',
  'Batalha de Rap': '#0369A1',
  Show: '#065F46',
  Outro: '#6B7280',
};

export default function EventoCard({ evento, onPress }) {
  const cor = TIPO_CORES[evento.tipo] || '#6B7280';

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.85}>
      <View style={[styles.tipoBadge, { backgroundColor: cor }]}>
        <Text style={styles.tipoText}>{evento.tipo}</Text>
      </View>
      <Text style={styles.titulo}>{evento.titulo}</Text>
      <Text style={styles.info}>📍 {evento.bairro}</Text>
      <Text style={styles.info}>📅 {evento.data} às {evento.horario}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    marginHorizontal: 16,
    shadowColor: '#000',
    shadowOpacity: 0.07,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  tipoBadge: {
    alignSelf: 'flex-start',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 3,
    marginBottom: 8,
  },
  tipoText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  titulo: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111',
    marginBottom: 6,
  },
  info: {
    fontSize: 13,
    color: '#555',
    marginTop: 2,
  },
});
