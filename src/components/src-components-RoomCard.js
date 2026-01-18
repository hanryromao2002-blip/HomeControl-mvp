import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const RoomCard = ({ room, onPress }) => {
  const getActiveDevicesCount = () => {
    // Aqui você implementaria a lógica real
    return Math.floor(Math.random() * 5); // Exemplo
  };

  return (
    <TouchableOpacity
      style={[styles.container, { backgroundColor: room.color + '20' }]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <View style={[styles.iconContainer, { backgroundColor: room.color }]}>
        <Icon name={room.icon} size={28} color="#fff" />
      </View>
      
      <Text style={styles.roomName}>{room.name}</Text>
      
      <View style={styles.stats}>
        <View style={styles.statItem}>
          <Icon name="devices" size={14} color="#666" />
          <Text style={styles.statText}>{room.deviceCount}</Text>
        </View>
        
        <View style={styles.statItem}>
          <Icon name="power" size={14} color="#666" />
          <Text style={styles.statText}>{getActiveDevicesCount()}</Text>
        </View>
      </View>
      
      <Icon 
        name="chevron-right" 
        size={20} 
        color={room.color} 
        style={styles.chevron}
      />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '48%',
    padding: 15,
    borderRadius: 20,
    marginBottom: 15,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  iconContainer: {
    width: 50,
    height: 50,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  roomName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 10,
  },
  stats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statText: {
    fontSize: 12,
    color: '#666',
    marginLeft: 4,
  },
  chevron: {
    position: 'absolute',
    bottom: 15,
    right: 15,
  },
});

export default RoomCard;