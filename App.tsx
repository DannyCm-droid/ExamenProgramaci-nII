import { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  Button,
  FlatList,
  SafeAreaView,
  TextInput,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';

type Tab = 'inicio' | 'estudiantes' | 'estadisticas';

export default function App() {
  const [tab, setTab] = useState<Tab>('inicio');
  const [contador, setContador] = useState(0);
  const [nombre, setNombre] = useState('');
  const [apellido, setApellido] = useState('');
  const [estudiantes, setEstudiantes] = useState([
    'Ana López',
    'Carlos Pérez',
    'María Gómez',
    'Luis Rodríguez',
  ]);

  const agregarEstudiante = () => {
    if (nombre.trim() === '' || apellido.trim() === '') {
      return;
    }
    setEstudiantes([...estudiantes, `${nombre.trim()} ${apellido.trim()}`]);
    setNombre('');
    setApellido('');
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="auto" />

      <View style={styles.content}>
        {tab === 'inicio' && (
          <View style={styles.screen}>
            <Text style={styles.title}>Examen Programación II</Text>
            <Text style={styles.text}>Contador: {contador}</Text>
            <Button title="Incrementar" onPress={() => setContador(contador + 1)} />
          </View>
        )}

        {tab === 'estudiantes' && (
          <View style={styles.screen}>
            <Text style={styles.title}>Estudiantes</Text>
            <FlatList
              data={estudiantes}
              keyExtractor={(_, index) => index.toString()}
              renderItem={({ item }) => (
                <Text style={styles.item}>• {item}</Text>
              )}
            />
            <TextInput
              style={styles.input}
              placeholder="Nombre"
              value={nombre}
              onChangeText={setNombre}
            />
            <TextInput
              style={styles.input}
              placeholder="Apellido"
              value={apellido}
              onChangeText={setApellido}
            />
            <Button title="Agregar estudiante" onPress={agregarEstudiante} />
          </View>
        )}

        {tab === 'estadisticas' && (
          <View style={styles.screen}>
            <Text style={styles.title}>Estadísticas</Text>
            <Text style={styles.text}>
              Total de estudiantes: {estudiantes.length}
            </Text>
          </View>
        )}
      </View>

      <View style={styles.tabs}>
        <View style={styles.tabButton}>
          <Button title="Inicio" onPress={() => setTab('inicio')} />
        </View>
        <View style={styles.tabButton}>
          <Button title="Estudiantes" onPress={() => setTab('estudiantes')} />
        </View>
        <View style={styles.tabButton}>
          <Button title="Estadísticas" onPress={() => setTab('estadisticas')} />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    flex: 1,
    padding: 20,
  },
  screen: {
    flex: 1,
    gap: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  text: {
    fontSize: 18,
  },
  item: {
    fontSize: 16,
    paddingVertical: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
  },
  tabs: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: '#ddd',
    paddingVertical: 8,
    paddingHorizontal: 4,
  },
  tabButton: {
    flex: 1,
  },
});
