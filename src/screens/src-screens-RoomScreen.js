import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import DeviceCard from '../components/DeviceCard';
import { rooms, devices } from '../data/roomsData';

export default function RoomScreen({ route, navigation }) {
  const { roomId } = route.params;
  const room = rooms.find(r => r.id === roomId);
  
  if (!room) {
    return (
      <View style={styles.errorContainer}>
        <Text>Cômodo não encontrado</Text>
      </View>
    );
  }

  const roomDevices = devices.filter(d => d.roomId === roomId);

  const toggleAllDevices = () => {
    const allOn = roomDevices.every(d => d.status === 'on');
    // Implementar lógica para ligar/desligar todos
    Alert.alert('Controle', `${allOn ? 'Desligando' : 'Ligando'} todos os dispositivos...`);
  };

  return (
    <ScrollView style={styles.container}>
      <StatusBar backgroundColor="#4A6FFF" barStyle="light-content" />
      
      {/* Header do Cômodo */}
      <View style={[styles.header, { backgroundColor: room.color }]}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Icon name="arrow-left" size={24} color="#fff" />
        </TouchableOpacity>
        
        <View style={styles.roomInfo}>
          <Icon name={room.icon} size={40} color="#fff" />
          <Text style={styles.roomName}>{room.name}</Text>
          <Text style={styles.deviceCount}>
            {roomDevices.length} dispositivos
          </Text>
        </View>
        
        <TouchableOpacity style={styles.editButton}>
          <Icon name="pencil" size={20} color="#fff" />
        </TouchableOpacity>
      </View>

      {/* Controles Rápidos */}
      <View style={styles.quickControls}>
        <TouchableOpacity style={styles.controlButton} onPress={toggleAllDevices}>
          <Icon name="power" size={24} color="#4A6FFF" />
          <Text style={styles.controlText}>Todos</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.controlButton}>
          <Icon name="brightness-6" size={24} color="#4A6FFF" />
          <Text style={styles.controlText}>Luzes</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.controlButton}>
          <Icon name="fan" size={24} color="#4A6FFF" />
          <Text style={styles.controlText}>Ventilação</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.controlButton}>
          <Icon name="cog" size={24} color="#4A6FFF" />
          <Text style={styles.controlText}>Config</Text>
        </TouchableOpacity>
      </View>

      {/* Dispositivos */}
      <View style={styles.devicesSection}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Dispositivos</Text>
          <TouchableOpacity 
            onPress={() => navigation.navigate('Devices', { screen: 'AddDevice' })}
          >
            <Text style={styles.addText}>+ Adicionar</Text>
          </TouchableOpacity>
        </View>
        
        {roomDevices.length > 0 ? (
          <View style={styles.devicesGrid}>
            {roomDevices.map((device) => (
              <DeviceCard key={device.id} device={device} style={styles.deviceCard} />
            ))}
          </View>
        ) : (
          <View style={styles.emptyRoom}>
            <Icon name="devices-off" size={60} color="#ccc" />
            <Text style={styles.emptyText}>Nenhum dispositivo neste cômodo</Text>
            <Text style={styles.emptySubtext}>
              Adicione dispositivos para começar a controlar
            </Text>
            <TouchableOpacity 
              style={styles.addDeviceButton}
              onPress={() => navigation.navigate('Devices', { screen: 'AddDevice' })}
            >
              <Text style={styles.addDeviceText}>Adicionar Dispositivo</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>

      {/* Estatísticas */}
      <View style={styles.statsCard}>
        <Text style={styles.statsTitle}>Estatísticas do Cômodo</Text>
        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>4.2h</Text>
            <Text style={styles.statLabel}>Uso diário</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statValue}>2.1kW</Text>
            <Text style={styles.statLabel}>Consumo hoje</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statValue}>R$ 15,30</Text>
            <Text style={styles.statLabel}>Custo mensal</Text>
          </View>
        </View>
      </View>

      {/* Cenas do Cômodo */}
      <View style={styles.scenesSection}>
        <Text style={styles.sectionTitle}>Cenas Recomendadas</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <TouchableOpacity style={[styles.sceneCard, { backgroundColor: '#FFA72620' }]}>
            <Icon name="weather-sunny" size={30} color="#FFA726" />
            <Text style={styles.sceneCardTitle}>Manhã</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={[styles.sceneCard, { backgroundColor: '#5C6BC020' }]}>
            <Icon name="movie" size={30} color="#5C6BC0" />
            <Text style={styles.sceneCardTitle}>Cinema</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={[styles.sceneCard, { backgroundColor: '#78909C20' }]}>
            <Icon name="moon-waning-crescent" size={30} color="#78909C" />
            <Text style={styles.sceneCardTitle}>Dormir</Text>
          </TouchableOpacity>
        </ScrollView>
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
    height: 200,
    paddingTop: 50,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  backButton: {
    position: 'absolute',
    top: 50,
    left: 20,
    zIndex: 1,
  },
  roomInfo: {
    alignItems: 'center',
    marginTop: 30,
  },
  roomName: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    marginTop: 10,
  },
  deviceCount: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 5,
  },
  editButton: {
    position: 'absolute',
    top: 50,
    right: 20,
  },
  quickControls: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#fff',
    marginHorizontal: 20,
    marginTop: -30,
    paddingVertical: 20,
    borderRadius: 20,
    elevation: 4,
  },
  controlButton: {
    alignItems: 'center',
  },
  controlText: {
    marginTop: 8,
    fontSize: 12,
    color: '#666',
    fontWeight: '500',
  },
  devicesSection: {
    padding: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  addText: {
    color: '#4A6FFF',
    fontSize: 14,
    fontWeight: '500',
  },
  devicesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  deviceCard: {
    width: '48%',
    marginBottom: 15,
  },
  emptyRoom: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#666',
    marginTop: 20,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
    marginTop: 10,
    marginBottom: 20,
  },
  addDeviceButton: {
    backgroundColor: '#4A6FFF',
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 25,
  },
  addDeviceText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  statsCard: {
    backgroundColor: '#fff',
    marginHorizontal: 20,
    marginBottom: 20,
    padding: 20,
    borderRadius: 20,
    elevation: 2,
  },
  statsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#4A6FFF',
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 5,
  },
  statDivider: {
    width: 1,
    backgroundColor: '#f0f0f0',
  },
  scenesSection: {
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  sceneCard: {
    width: 120,
    height: 120,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  sceneCardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginTop: 10,
  },
});