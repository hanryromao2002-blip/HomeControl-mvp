import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const initialScenes = [
  {
    id: '1',
    name: 'Bom Dia',
    icon: 'weather-sunny',
    color: '#FFA726',
    description: 'Luzes da sala e cafeteira ligam',
    active: true,
    devices: ['1', '2'],
  },
  {
    id: '2',
    name: 'Cinema em Casa',
    icon: 'movie',
    color: '#5C6BC0',
    description: 'Luzes baixas e TV liga',
    active: false,
    devices: ['3', '4', '5'],
  },
  {
    id: '3',
    name: 'Modo Sono',
    icon: 'moon-waning-crescent',
    color: '#78909C',
    description: 'Desliga tudo exceto alarme',
    active: false,
    devices: ['1', '2', '3', '4'],
  },
  {
    id: '4',
    name: 'Fora de Casa',
    icon: 'car',
    color: '#42A5F5',
    description: 'Desliga todos os dispositivos',
    active: true,
    devices: ['all'],
  },
  {
    id: '5',
    name: 'Receber Visitas',
    icon: 'account-group',
    color: '#66BB6A',
    description: 'Luzes principais e música ambiente',
    active: false,
    devices: ['1', '6'],
  },
  {
    id: '6',
    name: 'Trabalho',
    icon: 'laptop',
    color: '#AB47BC',
    description: 'Luz do escritório e silêncio',
    active: true,
    devices: ['7'],
  },
];

export default function ScenesScreen() {
  const [scenes, setScenes] = useState(initialScenes);

  const toggleScene = (id) => {
    setScenes(scenes.map(scene => 
      scene.id === id ? { ...scene, active: !scene.active } : scene
    ));
    
    // Aqui você implementaria o controle real dos dispositivos
    Alert.alert('Cena Ativada', 'Dispositivos configurados conforme a cena.');
  };

  const createNewScene = () => {
    Alert.alert('Nova Cena', 'Funcionalidade de criação de cenas em desenvolvimento.');
  };

  const SceneCard = ({ scene }) => (
    <TouchableOpacity
      style={[
        styles.sceneCard,
        { backgroundColor: scene.color + '20' }, // 20 = 12% opacity
      ]}
      onPress={() => toggleScene(scene.id)}
      activeOpacity={0.8}
    >
      <View style={[styles.iconContainer, { backgroundColor: scene.color }]}>
        <Icon name={scene.icon} size={30} color="#fff" />
      </View>
      
      <View style={styles.sceneContent}>
        <Text style={styles.sceneName}>{scene.name}</Text>
        <Text style={styles.sceneDescription}>{scene.description}</Text>
        
        <View style={styles.sceneFooter}>
          <View style={styles.deviceCount}>
            <Icon name="devices" size={16} color="#666" />
            <Text style={styles.deviceCountText}>
              {scene.devices[0] === 'all' ? 'Todos' : `${scene.devices.length} dispositivos`}
            </Text>
          </View>
          
          <View style={[styles.statusIndicator, scene.active && styles.statusActive]}>
            <Text style={styles.statusText}>
              {scene.active ? 'ATIVO' : 'INATIVO'}
            </Text>
          </View>
        </View>
      </View>
      
      <TouchableOpacity style={styles.moreButton}>
        <Icon name="dots-vertical" size={24} color="#666" />
      </TouchableOpacity>
    </TouchableOpacity>
  );

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Minhas Cenas</Text>
        <Text style={styles.subtitle}>
          Crie cenas para controlar vários dispositivos de uma vez
        </Text>
      </View>

      {/* Lista de Cenas */}
      <View style={styles.sceneList}>
        {scenes.map((scene) => (
          <SceneCard key={scene.id} scene={scene} />
        ))}
      </View>

      {/* Botão Nova Cena */}
      <TouchableOpacity style={styles.newSceneButton} onPress={createNewScene}>
        <View style={styles.newSceneIcon}>
          <Icon name="plus" size={30} color="#4A6FFF" />
        </View>
        <View style={styles.newSceneContent}>
          <Text style={styles.newSceneTitle}>Criar Nova Cena</Text>
          <Text style={styles.newSceneDescription}>
            Combine dispositivos em uma ação única
          </Text>
        </View>
        <Icon name="chevron-right" size={24} color="#4A6FFF" />
      </TouchableOpacity>

      {/* Dicas */}
      <View style={styles.tipsContainer}>
        <Text style={styles.tipsTitle}>💡 Dicas de Uso</Text>
        <View style={styles.tip}>
          <Icon name="lightbulb-on" size={20} color="#FFA726" />
          <Text style={styles.tipText}>
            Crie cenas baseadas em sua rotina diária
          </Text>
        </View>
        <View style={styles.tip}>
          <Icon name="clock-outline" size={20} color="#4A6FFF" />
          <Text style={styles.tipText}>
            Programe cenas para ativar automaticamente
          </Text>
        </View>
        <View style={styles.tip}>
          <Icon name="voice" size={20} color="#66BB6A" />
          <Text style={styles.tipText}>
            Use comandos de voz para ativar cenas rapidamente
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    padding: 20,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginTop: 5,
  },
  sceneList: {
    padding: 15,
  },
  sceneCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 20,
    marginBottom: 15,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  iconContainer: {
    width: 60,
    height: 60,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  sceneContent: {
    flex: 1,
  },
  sceneName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  sceneDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 10,
  },
  sceneFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  deviceCount: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  deviceCountText: {
    marginLeft: 5,
    fontSize: 12,
    color: '#666',
  },
  statusIndicator: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 12,
    backgroundColor: '#f0f0f0',
  },
  statusActive: {
    backgroundColor: '#4A6FFF20',
  },
  statusText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#4A6FFF',
  },
  moreButton: {
    padding: 5,
  },
  newSceneButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    marginHorizontal: 15,
    marginBottom: 20,
    padding: 20,
    borderRadius: 20,
    elevation: 2,
  },
  newSceneIcon: {
    width: 50,
    height: 50,
    borderRadius: 15,
    backgroundColor: '#4A6FFF10',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  newSceneContent: {
    flex: 1,
  },
  newSceneTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  newSceneDescription: {
    fontSize: 14,
    color: '#666',
  },
  tipsContainer: {
    backgroundColor: '#fff',
    marginHorizontal: 15,
    marginBottom: 30,
    padding: 20,
    borderRadius: 20,
  },
  tipsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  tip: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  tipText: {
    marginLeft: 10,
    fontSize: 14,
    color: '#666',
    flex: 1,
  },
});