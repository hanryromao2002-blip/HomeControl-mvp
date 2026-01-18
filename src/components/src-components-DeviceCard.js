import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
  Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { deviceIcons, deviceColors } from '../data/deviceTypes';

const DeviceCard = ({ device, style, compact = false }) => {
  const [status, setStatus] = useState(device.status);
  const [scaleAnim] = useState(new Animated.Value(1));

  const toggleDevice = () => {
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 0.9,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();

    // Aqui você implementaria a comunicação real com o dispositivo
    const newStatus = status === 'on' ? 'off' : 'on';
    setStatus(newStatus);
    
    // Simular comunicação
    setTimeout(() => {
      if (Math.random() > 0.1) { // 90% de sucesso
        setStatus(newStatus);
      } else {
        Alert.alert('Erro', 'Não foi possível conectar ao dispositivo');
      }
    }, 300);
  };

  const getDeviceIcon = (type) => {
    return deviceIcons[type] || 'power-socket';
  };

  const getDeviceColor = (type) => {
    return deviceColors[type] || '#78909C';
  };

  const animatedStyle = {
    transform: [{ scale: scaleAnim }],
  };

  if (compact) {
    return (
      <Animated.View style={[styles.compactContainer, animatedStyle, style]}>
        <TouchableOpacity
          style={[
            styles.compactCard,
            { backgroundColor: getDeviceColor(device.type) + '20' },
          ]}
          onPress={toggleDevice}
          activeOpacity={0.8}
        >
          <View style={styles.compactHeader}>
            <View
              style={[
                styles.iconCompact,
                { backgroundColor: getDeviceColor(device.type) },
              ]}
            >
              <Icon
                name={getDeviceIcon(device.type)}
                size={20}
                color="#fff"
              />
            </View>
            <Icon
              name={status === 'on' ? 'circle' : 'circle-outline'}
              size={16}
              color={status === 'on' ? getDeviceColor(device.type) : '#ccc'}
            />
          </View>
          <Text style={styles.compactName} numberOfLines={1}>
            {device.name}
          </Text>
          <Text style={styles.compactRoom} numberOfLines={1}>
            {device.room}
          </Text>
        </TouchableOpacity>
      </Animated.View>
    );
  }

  return (
    <Animated.View style={[styles.container, animatedStyle, style]}>
      <TouchableOpacity
        style={[
          styles.card,
          { borderLeftColor: getDeviceColor(device.type) },
          status === 'on' && styles.cardActive,
        ]}
        onPress={toggleDevice}
        activeOpacity={0.8}
      >
        <View style={styles.header}>
          <View
            style={[
              styles.iconContainer,
              { backgroundColor: getDeviceColor(device.type) },
            ]}
          >
            <Icon
              name={getDeviceIcon(device.type)}
              size={24}
              color="#fff"
            />
          </View>
          
          <TouchableOpacity style={styles.moreButton}>
            <Icon name="dots-vertical" size={20} color="#999" />
          </TouchableOpacity>
        </View>

        <Text style={styles.deviceName} numberOfLines={2}>
          {device.name}
        </Text>
        
        <View style={styles.footer}>
          <View style={styles.roomContainer}>
            <Icon name="room-service" size={14} color="#666" />
            <Text style={styles.roomText} numberOfLines={1}>
              {device.room}
            </Text>
          </View>
          
          <View style={styles.statusContainer}>
            <View
              style={[
                styles.statusDot,
                status === 'on'
                  ? { backgroundColor: getDeviceColor(device.type) }
                  : styles.statusDotOff,
              ]}
            />
            <Text
              style={[
                styles.statusText,
                status === 'on'
                  ? { color: getDeviceColor(device.type) }
                  : styles.statusTextOff,
              ]}
            >
              {status === 'on' ? 'LIGADO' : 'DESLIGADO'}
            </Text>
          </View>
        </View>

        {device.power && (
          <View style={styles.powerBadge}>
            <Icon name="lightning-bolt" size={12} color="#FFA726" />
            <Text style={styles.powerText}>{device.power}W</Text>
          </View>
        )}
      </TouchableOpacity>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    backgroundColor: '#fff',
  },
  card: {
    padding: 15,
    borderRadius: 20,
    backgroundColor: '#fff',
    borderLeftWidth: 4,
    minHeight: 150,
  },
  cardActive: {
    backgroundColor: '#f9f9f9',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  iconContainer: {
    width: 50,
    height: 50,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  moreButton: {
    padding: 5,
  },
  deviceName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 10,
    minHeight: 40,
  },
  footer: {
    marginTop: 'auto',
  },
  roomContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  roomText: {
    fontSize: 12,
    color: '#666',
    marginLeft: 5,
    flex: 1,
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  statusDotOff: {
    backgroundColor: '#ccc',
  },
  statusText: {
    fontSize: 11,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  statusTextOff: {
    color: '#999',
  },
  powerBadge: {
    position: 'absolute',
    top: 15,
    right: 15,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFA72610',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  powerText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#FFA726',
    marginLeft: 3,
  },
  // Estilos compactos
  compactContainer: {
    borderRadius: 15,
    elevation: 2,
    backgroundColor: '#fff',
  },
  compactCard: {
    padding: 15,
    borderRadius: 15,
    width: 150,
    height: 120,
  },
  compactHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  iconCompact: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  compactName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 5,
  },
  compactRoom: {
    fontSize: 12,
    color: '#666',
  },
});

export default DeviceCard;