import React, { useState } from 'react';
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  ScrollView,
  Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { deviceTypes } from '../data/deviceTypes';

const AddDeviceModal = ({ visible, onClose, onAdd }) => {
  const [step, setStep] = useState(1);
  const [deviceData, setDeviceData] = useState({
    name: '',
    type: '',
    room: '',
    ip: '',
    connectionType: 'wifi',
  });

  const connectionTypes = [
    { id: 'wifi', name: 'Wi-Fi', icon: 'wifi' },
    { id: 'ir', name: 'Infravermelho', icon: 'remote' },
    { id: 'bluetooth', name: 'Bluetooth', icon: 'bluetooth' },
  ];

  const rooms = [
    { id: 'living', name: 'Sala' },
    { id: 'bedroom', name: 'Quarto' },
    { id: 'kitchen', name: 'Cozinha' },
    { id: 'bathroom', name: 'Banheiro' },
    { id: 'office', name: 'Escritório' },
    { id: 'garage', name: 'Garagem' },
  ];

  const handleNext = () => {
    if (step === 1 && !deviceData.connectionType) {
      Alert.alert('Seleção', 'Por favor, selecione um tipo de conexão');
      return;
    }
    if (step === 2 && !deviceData.type) {
      Alert.alert('Seleção', 'Por favor, selecione um tipo de dispositivo');
      return;
    }
    if (step === 3 && (!deviceData.name || !deviceData.room)) {
      Alert.alert('Dados', 'Por favor, preencha todos os campos');
      return;
    }
    setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleFinish = () => {
    onAdd(deviceData);
    setStep(1);
    setDeviceData({
      name: '',
      type: '',
      room: '',
      ip: '',
      connectionType: 'wifi',
    });
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <View style={styles.stepContainer}>
            <Text style={styles.stepTitle}>Tipo de Conexão</Text>
            <Text style={styles.stepDescription}>
              Como seu dispositivo se conecta?
            </Text>
            
            <View style={styles.optionsGrid}>
              {connectionTypes.map((type) => (
                <TouchableOpacity
                  key={type.id}
                  style={[
                    styles.optionCard,
                    deviceData.connectionType === type.id && styles.optionSelected,
                  ]}
                  onPress={() => setDeviceData({ ...deviceData, connectionType: type.id })}
                >
                  <View style={[
                    styles.optionIcon,
                    { backgroundColor: type.id === 'wifi' ? '#4A6FFF20' : 
                                     type.id === 'ir' ? '#FF704320' : '#66BB6A20' }
                  ]}>
                    <Icon 
                      name={type.icon} 
                      size={30} 
                      color={type.id === 'wifi' ? '#4A6FFF' : 
                             type.id === 'ir' ? '#FF7043' : '#66BB6A'} 
                    />
                  </View>
                  <Text style={styles.optionName}>{type.name}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        );

      case 2:
        return (
          <View style={styles.stepContainer}>
            <Text style={styles.stepTitle}>Tipo de Dispositivo</Text>
            <Text style={styles.stepDescription}>
              Que tipo de dispositivo você quer adicionar?
            </Text>
            
            <ScrollView style={styles.devicesScroll}>
              {deviceTypes.map((type) => (
                <TouchableOpacity
                  key={type.id}
                  style={[
                    styles.deviceOption,
                    deviceData.type === type.id && styles.deviceSelected,
                  ]}
                  onPress={() => setDeviceData({ ...deviceData, type: type.id })}
                >
                  <View style={[
                    styles.deviceIcon,
                    { backgroundColor: type.color + '20' }
                  ]}>
                    <Icon name={type.icon} size={24} color={type.color} />
                  </View>
                  <View style={styles.deviceInfo}>
                    <Text style={styles.deviceName}>{type.name}</Text>
                    <Text style={styles.deviceDescription}>
                      {type.description}
                    </Text>
                  </View>
                  {deviceData.type === type.id && (
                    <Icon name="check-circle" size={24} color={type.color} />
                  )}
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        );

      case 3:
        return (
          <View style={styles.stepContainer}>
            <Text style={styles.stepTitle}>Configuração</Text>
            <Text style={styles.stepDescription}>
              Dê um nome e localize seu dispositivo
            </Text>
            
            <View style={styles.form}>
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Nome do Dispositivo</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Ex: Lâmpada da Sala"
                  value={deviceData.name}
                  onChangeText={(text) => setDeviceData({ ...deviceData, name: text })}
                />
              </View>
              
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Cômodo</Text>
                <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                  {rooms.map((room) => (
                    <TouchableOpacity
                      key={room.id}
                      style={[
                        styles.roomButton,
                        deviceData.room === room.id && styles.roomSelected,
                      ]}
                      onPress={() => setDeviceData({ ...deviceData, room: room.id })}
                    >
                      <Text style={[
                        styles.roomButtonText,
                        deviceData.room === room.id && styles.roomButtonTextSelected,
                      ]}>
                        {room.name}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </ScrollView>
              </View>
              
              {deviceData.connectionType === 'wifi' && (
                <View style={styles.inputGroup}>
                  <Text style={styles.label}>Endereço IP (opcional)</Text>
                  <TextInput
                    style={styles.input}
                    placeholder="Ex: 192.168.1.100"
                    value={deviceData.ip}
                    onChangeText={(text) => setDeviceData({ ...deviceData, ip: text })}
                    keyboardType="numeric"
                  />
                </View>
              )}
            </View>
          </View>
        );

      default:
        return null;
    }
  };

  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={visible}
      onRequestClose={onClose}
    >
      <View style={styles.modalContainer}>
        <View style={styles.modalContent}>
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity onPress={step > 1 ? handleBack : onClose}>
              <Icon name={step > 1 ? "arrow-left" : "close"} size={24} color="#333" />
            </TouchableOpacity>
            
            <View style={styles.steps}>
              {[1, 2, 3].map((s) => (
                <View
                  key={s}
                  style={[
                    styles.stepDot,
                    s <= step ? styles.stepActive : styles.stepInactive,
                  ]}
                />
              ))}
            </View>
            
            <Text style={styles.stepCounter}>{step}/3</Text>
          </View>

          {/* Conteúdo do Step */}
          {renderStep()}

          {/* Botões */}
          <View style={styles.footer}>
            {step < 3 ? (
              <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
                <Text style={styles.nextButtonText}>Continuar</Text>
                <Icon name="arrow-right" size={20} color="#fff" />
              </TouchableOpacity>
            ) : (
              <TouchableOpacity style={styles.finishButton} onPress={handleFinish}>
                <Text style={styles.finishButtonText}>Concluir</Text>
                <Icon name="check" size={20} color="#fff" />
              </TouchableOpacity>
            )}
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    maxHeight: '90%',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  steps: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  stepDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginHorizontal: 4,
  },
  stepActive: {
    backgroundColor: '#4A6FFF',
  },
  stepInactive: {
    backgroundColor: '#ddd',
  },
  stepCounter: {
    fontSize: 14,
    color: '#666',
    fontWeight: '600',
  },
  stepContainer: {
    padding: 20,
  },
  stepTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  stepDescription: {
    fontSize: 16,
    color: '#666',
    marginBottom: 30,
  },
  optionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  optionCard: {
    width: '48%',
    alignItems: 'center',
    padding: 20,
    borderRadius: 15,
    backgroundColor: '#f9f9f9',
    marginBottom: 15,
  },
  optionSelected: {
    backgroundColor: '#4A6FFF10',
    borderWidth: 2,
    borderColor: '#4A6FFF',
  },
  optionIcon: {
    width: 70,
    height: 70,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },
  optionName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  devicesScroll: {
    maxHeight: 300,
  },
  deviceOption: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderRadius: 15,
    backgroundColor: '#f9f9f9',
    marginBottom: 10,
  },
  deviceSelected: {
    backgroundColor: '#4A6FFF10',
    borderWidth: 2,
    borderColor: '#4A6FFF',
  },
  deviceIcon: {
    width: 50,
    height: 50,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  deviceInfo: {
    flex: 1,
  },
  deviceName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 5,
  },
  deviceDescription: {
    fontSize: 12,
    color: '#666',
  },
  form: {
    marginTop: 10,
  },
  inputGroup: {
    marginBottom: 25,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 10,
  },
  input: {
    backgroundColor: '#f9f9f9',
    padding: 15,
    borderRadius: 15,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#eee',
  },
  roomButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: '#f9f9f9',
    marginRight: 10,
  },
  roomSelected: {
    backgroundColor: '#4A6FFF',
  },
  roomButtonText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  roomButtonTextSelected: {
    color: '#fff',
  },
  footer: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  nextButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#4A6FFF',
    padding: 18,
    borderRadius: 15,
  },
  nextButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
    marginRight: 10,
  },
  finishButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#66BB6A',
    padding: 18,
    borderRadius: 15,
  },
  finishButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
    marginRight: 10,
  },
});

export default AddDeviceModal;