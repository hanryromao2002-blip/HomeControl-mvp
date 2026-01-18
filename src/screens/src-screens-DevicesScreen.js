import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  Modal,
  Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import DeviceCard from '../components/DeviceCard';
import AddDeviceModal from '../components/AddDeviceModal';
import { devices } from '../data/roomsData';

export default function DevicesScreen() {
  const [search, setSearch] = useState('');
  const [filteredDevices, setFilteredDevices] = useState(devices);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedType, setSelectedType] = useState('all');

  useEffect(() => {
    filterDevices();
  }, [search, selectedType]);

  const filterDevices = () => {
    let result = devices;
    
    if (selectedType !== 'all') {
      result = result.filter(device => device.type === selectedType);
    }
    
    if (search.trim() !== '') {
      result = result.filter(device =>
        device.name.toLowerCase().includes(search.toLowerCase()) ||
        device.room.toLowerCase().includes(search.toLowerCase())
      );
    }
    
    setFilteredDevices(result);
  };

  const deviceTypes = [
    { id: 'all', name: 'Todos', icon: 'view-grid' },
    { id: 'light', name: 'Luzes', icon: 'lightbulb' },
    { id: 'tv', name: 'TVs', icon: 'television' },
    { id: 'ac', name: 'Ar Condicionado', icon: 'air-conditioner' },
    { id: 'socket', name: 'Tomadas', icon: 'power-socket' },
    { id: 'other', name: 'Outros', icon: 'dots-horizontal' },
  ];

  const handleAddDevice = (deviceData) => {
    // Aqui você implementaria a lógica para adicionar o dispositivo
    Alert.alert('Dispositivo Adicionado', `${deviceData.name} foi adicionado com sucesso!`);
    setModalVisible(false);
  };

  const renderItem = ({ item }) => (
    <DeviceCard device={item} style={styles.deviceItem} />
  );

  return (
    <View style={styles.container}>
      {/* Barra de Busca */}
      <View style={styles.searchContainer}>
        <Icon name="magnify" size={24} color="#666" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Buscar dispositivos..."
          value={search}
          onChangeText={setSearch}
        />
        {search !== '' && (
          <TouchableOpacity onPress={() => setSearch('')}>
            <Icon name="close-circle" size={20} color="#999" />
          </TouchableOpacity>
        )}
      </View>

      {/* Filtros por Tipo */}
      <FlatList
        horizontal
        data={deviceTypes}
        keyExtractor={(item) => item.id}
        showsHorizontalScrollIndicator={false}
        style={styles.filterList}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[
              styles.filterButton,
              selectedType === item.id && styles.filterButtonActive,
            ]}
            onPress={() => setSelectedType(item.id)}
          >
            <Icon
              name={item.icon}
              size={20}
              color={selectedType === item.id ? '#fff' : '#666'}
            />
            <Text
              style={[
                styles.filterText,
                selectedType === item.id && styles.filterTextActive,
              ]}
            >
              {item.name}
            </Text>
          </TouchableOpacity>
        )}
      />

      {/* Lista de Dispositivos */}
      <FlatList
        data={filteredDevices}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.deviceList}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Icon name="devices-off" size={80} color="#ccc" />
            <Text style={styles.emptyText}>Nenhum dispositivo encontrado</Text>
            <Text style={styles.emptySubtext}>
              Tente ajustar os filtros ou adicionar novos dispositivos
            </Text>
          </View>
        }
        numColumns={2}
      />

      {/* Botão Flutuante */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => setModalVisible(true)}
      >
        <Icon name="plus" size={30} color="#fff" />
      </TouchableOpacity>

      {/* Modal de Adição */}
      <AddDeviceModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onAdd={handleAddDevice}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    margin: 15,
    paddingHorizontal: 15,
    borderRadius: 15,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 15,
    fontSize: 16,
  },
  filterList: {
    paddingHorizontal: 15,
    marginBottom: 15,
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 10,
    marginRight: 10,
    borderRadius: 25,
    backgroundColor: '#fff',
    elevation: 1,
  },
  filterButtonActive: {
    backgroundColor: '#4A6FFF',
  },
  filterText: {
    marginLeft: 8,
    color: '#666',
    fontWeight: '500',
  },
  filterTextActive: {
    color: '#fff',
  },
  deviceList: {
    paddingHorizontal: 15,
    paddingBottom: 100,
  },
  deviceItem: {
    flex: 1,
    margin: 8,
    maxWidth: '48%',
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 100,
    width: '100%',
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
    paddingHorizontal: 40,
  },
  fab: {
    position: 'absolute',
    right: 25,
    bottom: 25,
    backgroundColor: '#4A6FFF',
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
});