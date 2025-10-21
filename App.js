import React from 'react';
import { Image, StyleSheet, View, Text } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      {/* Partie 6 : Logo + Nom de l’école */}
      <View style={styles.header}>
        <Image
          source={require('./assets/emsi.png')}
          style={styles.logo}
          resizeMode="contain"
        />
        <Text style={styles.schoolName}>EMSI MAARIF</Text>
      </View>

      {/* Partie 7 : Informations de l’étudiant */}
      <View style={styles.info}>
        <Text style={styles.label}>
          Nom : <Text style={styles.value}>HAKATI</Text>
        </Text>
        <Text style={styles.label}>
          Prénom : <Text style={styles.value}>YOUSSEF</Text>
        </Text>
        <Text style={styles.label}>
          Année universitaire : <Text style={styles.value}>2025 / 2026</Text>
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f6f7fb',
    gap: 40, // espace entre header et info
  },

  // Partie 6
  header: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    gap: 20,
  },

  logo: {
    width: 100,
    height: 100,
  },

  schoolName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1f2937',
    marginTop: 20,
    letterSpacing: 1,
  },

  // Partie 7
  info: {
    alignItems: 'center',
    gap: 8,
  },

  label: {
    fontSize: 16,
    color: '#6b7280',
    fontWeight: '500',
  },

  value: {
    fontSize: 17,
    color: '#111827',
    fontWeight: 'bold',
  },
});
