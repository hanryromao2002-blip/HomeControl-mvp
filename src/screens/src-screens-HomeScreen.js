import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  ImageBackground,
  RefreshControl,
  Dimensions,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import RoomCard from '../components/RoomCard';
import DeviceCard from '../components/DeviceCard';
import { rooms, devices } from '../data/roomsData';

const { width } = Dimensions.get('window');

export default function HomeScreen({ navigation }) {
  const [refreshing, setRefreshing] = useState(false);
  const [quickDevices, setQuickDevices] = useState([]);

  useEffect(() => {
    // Dispositivos mais usados (exemplo)
    const quickAccess = devices.filter(d => d.quickAccess).slice(0, 4);
    setQuickDevices(quickAccess);
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    // Simular atualização de dados
    setTimeout(() => setRefreshing(false), 1000);
  };

  const getActiveDevices = () => {
    return devices.filter(d => d.status === 'on').length;
  };

  return (
    <ScrollView 
      style={styles.container}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      <StatusBar backgroundColor="#4A6FFF" barStyle="light-content" />
      
      {/* Header */}
      <ImageBackground
        source={require('../assets/images/home-bg.jpg')}
        style={styles.header}
        imageStyle={{ borderBottomLeftRadius: 30, borderBottomRightRadius: 30 }}
      >
        <View style={styles.headerOverlay}>
          <Text style={styles.welcomeText}>Bem-vindo de volta!</Text>
          <Text style={styles.statusText}>
            {getActiveDevices()} de {devices.length} dispositivos ativos
          </Text>
          
          <View style={styles.statsContainer}>
            <View style={styles.statCard}>
              <Icon name="home" size={24} color="#4A6FFF" />
              <Text style={styles.statNumber}>{rooms.length}</Text>
              <Text style={styles.statLabel}>Cômodos</Text>
            </View>
            
            <View style={styles.statCard}>
              <Icon name="power" size={24} color="#4A6FFF" />
              <Text style={styles.statNumber}>{getActiveDevices()}</Text>
              <Text style={styles.statLabel}>Ativos</Text>
            </View>
            
            <View style={styles.statCard}>
              <Icon name="weather-sunny" size={24} color="#4A6FFF" />
              <Text style={styles.statNumber}>3</Text>
              <Text style={styles.statLabel}>Cenas</Text>
            </View>
          </View>
        </View>
      </ImageBackground>

      {/* Acesso Rápido */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Acesso Rápido</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Devices')}>
            <Text style={styles.seeAll}>Ver Todos</Text>
          </TouchableOpacity>
        </View>
        
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          style={styles.quickAccessScroll}
        >
          {quickDevices.map((device) => (
            <DeviceCard
              key={device.id}
              device={device}
              style={styles.quickDeviceCard}
              compact
            />
          ))}
        </ScrollView>
      </View>

      {/* Cômodos */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Cômodos</Text>
          <TouchableOpacity>
            <Icon name="plus" size={24} color="#4A6FFF" />
          </TouchableOpacity>
        </View>
        
        <View style={styles.roomsGrid}>
          {rooms.map((room) => (
            <RoomCard
              key={room.id}
              room={room}
              onPress={() => navigation.navigate('Room', { roomId: room.id })}
            />
          ))}
        </View>
      </View>

      {/* Cenas Favoritas */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Cenas Favoritas</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Scenes')}>
            <Text style={styles.seeAll}>Criar</Text>
          </TouchableOpacity>
        </View>
        
        <View style={styles.scenesContainer}>
          <TouchableOpacity style={[styles.sceneCard, styles.sceneMorning]}>
            <Icon name="weather-sunny" size={30} color="#fff" />
            <Text style={styles.sceneText}>Manhã</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={[styles.sceneCard, styles.sceneNight]}>
            <Icon name="moon-waning-crescent" size={30} color="#fff" />
            <Text style={styles.sceneText}>Noite</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={[styles.sceneCard, styles.sceneAway]}>
            <Icon name="car" size={30} color="#fff" />
            <Text style={styles.sceneText}>Fora</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Adicionar Dispositivo */}
      <TouchableOpacity 
        style={styles.addButton}
        onPress={() => navigation.navigate('Devices', { screen: 'AddDevice' })}
      >
        <Icon name="plus-circle" size={60} color="#4A6FFF" />
        <Text style={styles.addButtonText}>Adicionar Dispositivo</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    height: 250,
    marginBottom: 20,
  },
  headerOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    padding: 20,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    justifyContent: 'center',
  },
  welcomeText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 5,
  },
  statusText: {
    fontSize: 16,
    color: '#fff',
    opacity: 0.9,
    marginBottom: 25,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 10,
  },
  statCard: {
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.9)',
    padding: 15,
    borderRadius: 15,
    width: width * 0.25,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 5,
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 25,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  seeAll: {
    color: '#4A6FFF',
    fontSize: 14,
  },
  quickAccessScroll: {
    marginHorizontal: -20,
    paddingHorizontal: 20,
  },
  quickDeviceCard: {
    width: 150,
    marginRight: 15,
  },
  roomsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  scenesContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  sceneCard: {
    width: width * 0.28,
    height: 100,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sceneMorning: {
    backgroundColor: '#FFA726',
  },
  sceneNight: {
    backgroundColor: '#5C6BC0',
  },
  sceneAway: {
    backgroundColor: '#78909C',
  },
  sceneText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginTop: 8,
  },
  addButton: {
    alignItems: 'center',
    marginVertical: 30,
    padding: 20,
  },
  addButtonText: {
    color: '#4A6FFF',
    fontSize: 16,
    fontWeight: '600',
    marginTop: 10,
  },
});