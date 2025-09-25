import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { Pressable, Text, View, Image, TextInput } from 'react-native';
import styles from './assets/css/style'; 

export default function App() {
  const [name, setNome] = React.useState('');
  const [imagem, setImagem] = React.useState(require('./assets/img/fofinhos.png'));

  // palavras chaves
  const imagensMap = {
    "gato": require('./assets/img/gatinho.png'),
    "capivara": require('./assets/img/capi.png'),
    "girafa": require('./assets/img/girafa.png'),
    "macaco": require('./assets/img/macaco.png'),
    "panda": require('./assets/img/panda.png'),
    "cachorro": require('./assets/img/cachorrinho.jpeg'),
    
  };

  function trocarImagem() {
    const palavra = name.toLowerCase().trim(); // ignora maiúsculas/minúsculas e espaços
    if (imagensMap[palavra]) {
      setImagem(imagensMap[palavra]);
    } else {
      setImagem(require('./assets/img/fofinhos.png')); // imagem padrão
    }
  }

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <Text style={styles.label}>Digite um animal:</Text> 

      <TextInput
        style={styles.input}
        onChangeText={(value) => setNome(value)}
        placeholder="Ex: macaco, girafa..."
        placeholderTextColor="#999"
        value={name}
      />

      <Pressable style={styles.button} onPress={trocarImagem}>
        <Text style={styles.buttonText}>VER</Text>
      </Pressable>

      {name.length ? (
        <Text style={styles.welcome}>Você digitou: {name}</Text>
      ) : null}

      <Image source={imagem} style={styles.image}/>
    </View>
  );
}
