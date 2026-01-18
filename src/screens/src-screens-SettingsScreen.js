import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Switch,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Linking,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

export default function SettingsScreen() {
  const [settings, setSettings] = useState({
    notifications: true,
    darkMode: false,
    autoDiscovery: true,
    voiceControl: false,
    dataSync: true,
  });

  const toggleSetting = (key) => {
    setSettings({ ...settings, [key]: !settings[key] });
  };

  const menuItems = [
    {
      title: 'Conta',
      items: [
        { icon: 'account', label: 'Perfil', action: 'profile' },
        { icon: 'home-group', label: 'Casas', action: 'homes' },
        { icon: 'account-multiple', label: 'Compartilhamento', action: 'share' },
      ],
    },
    {
      title: 'Preferências',
      items: [
        { 
          icon: 'bell', 
          label: 'Notificações', 
          action: 'toggle', 
          key: 'notifications',
          value: settings.notifications 
        },
        { 
          icon: 'weather-night', 
          label: 'Modo Escuro', 
          action: 'toggle', 
          key: 'darkMode',
          value: settings.darkMode 
        },
        { 
          icon: 'robot', 
          label: 'Controle por Voz', 
          action: 'toggle', 
          key: 'voiceControl',
          value: settings.voiceControl 
        },
        { 
          icon: 'cloud-sync', 
          label: 'Sincronização em Nuvem', 
          action: 'toggle', 
          key: 'dataSync',
          value: settings.dataSync 
        },
      ],
    },
    {
      title: 'Dispositivos',
      items: [
        { icon: 'radar', label: 'Descoberta Automática', action: 'discovery' },
        { icon: 'infrared', label: 'Configurar Infravermelho', action: 'infrared' },
        { icon: 'wifi', label: 'Configurar Rede', action: 'network' },
      ],
    },
    {
      title: 'Ajuda',
      items: [
        { icon: 'help-circle', label: 'Ajuda e Suporte', action: 'help' },
        { icon: 'text-box', label: 'Termos de Uso', action: 'terms' },
        { icon: 'shield', label: 'Política de Privacidade', action: 'privacy' },
        { icon: 'information', label: 'Sobre o App', action: 'about' },
      ],
    },
  ];

  const handleAction = (action, key) => {
    switch (action) {
      case 'toggle':
        toggleSetting(key);
        break;
      case 'profile':
        Alert.alert('Perfil', 'Tela de perfil em desenvolvimento.');
        break;
      case 'infrared':
        Alert.alert('Infravermelho', 'Configuração do módulo IR.');
        break;
      case 'help':
        Linking.openURL('mailto:support@homecontrol.app');
        break;
      case 'about':
        Alert.alert(
          'Sobre o HomeControl',
          'Versão 1.0.0\n\nDesenvolvido com ❤️ para automação residencial.\n\n© 2024 HomeControl Team'
        );
        break;
      default:
        Alert.alert('Funcionalidade', 'Em desenvolvimento.');
    }
  };

  const MenuSection = ({ title, items }) => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <View style={styles.sectionContent}>
        {items.map((item, index) => (
          <TouchableOpacity
            key={index}
            style={styles.menuItem}
            onPress={() => handleAction(item.action, item.key)}
            disabled={item.action === 'toggle'}
          >
            <View style={styles.menuItemLeft}>
              <View style={styles.iconContainer}>
                <Icon name={item.icon} size={22} color="#4A6FFF" />
              </View>
              <Text style={styles.menuLabel}>{item.label}</Text>
            </View>
            
            {item.action === 'toggle' ? (
              <Switch
                value={item.value}
                onValueChange={() => toggleSetting(item.key)}
                trackColor={{ false: '#ccc', true: '#4A6FFF' }}
              />
            ) : (
              <Icon name="chevron-right" size={24} color="#ccc" />
            )}
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  return (
    <ScrollView style={styles.container}>
      {/* Header do Perfil */}
      <View style={styles.profileHeader}>
        <View style={styles.avatar}>
          <Icon name="account" size={40} color="#fff" />
        </View>
        <View style={styles.profileInfo}>
          <Text style={styles.profileName}>Usuário HomeControl</Text>
          <Text style={styles.profileEmail}>usuario@exemplo.com</Text>
        </View>
        <TouchableOpacity style={styles.editButton}>
          <Icon name="pencil" size={20} color="#4A6FFF" />
        </TouchableOpacity>
      </View>

      {/* Status do Sistema */}
      <View style={styles.statusCard}>
        <View style={styles.statusItem}>
          <Icon name="wifi" size={24} color="#4A6FFF" />
          <Text style={styles.statusLabel}>Rede</Text>
          <Text style={styles.statusValue}>Conectado</Text>
        </View>
        <View style={styles.statusDivider} />
        <View style={styles.statusItem}>
          <Icon name="shield-check" size={24} color="#66BB6A" />
          <Text style={styles.statusLabel}>Segurança</Text>
          <Text style={styles.statusValue}>Ativa</Text>
        </View>
        <View style={styles.statusDivider} />
        <View style={styles.statusItem}>
          <Icon name="update" size={24} color="#FFA726" />
          <Text style={styles.statusLabel}>Última Sinc.</Text>
          <Text style={styles.statusValue}>2 min</Text>
        </View>
      </View>

      {/* Menu de Configurações */}
      {menuItems.map((section, index) => (
        <MenuSection key={index} title={section.title} items={section.items} />
      ))}

      {/* Ações Importantes */}
      <View style={styles.actionsSection}>
        <TouchableOpacity style={[styles.actionButton, styles.backupButton]}>
          <Icon name="backup-restore" size={24} color="#4A6FFF" />
          <Text style={styles.actionText}>Fazer Backup</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={[styles.actionButton, styles.resetButton]}>
          <Icon name="refresh" size={24} color="#FF7043" />
          <Text style={styles.actionText}>Redefinir App</Text>
        </TouchableOpacity>
      </View>

      {/* Logout */}
      <TouchableOpacity style={styles.logoutButton}>
        <Icon name="logout" size={24} color="#FF3B30" />
        <Text style={styles.logoutText}>Sair da Conta</Text>
      </TouchableOpacity>

      {/* Versão */}
      <Text style={styles.versionText}>HomeControl v1.0.0</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 20,
    marginBottom: 15,
  },
  avatar: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: '#4A6FFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  profileEmail: {
    fontSize: 14,
    color: '#666',
  },
  editButton: {
    padding: 10,
  },
  statusCard: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    marginHorizontal: 15,
    marginBottom: 20,
    padding: 20,
    borderRadius: 15,
    elevation: 2,
  },
  statusItem: {
    flex: 1,
    alignItems: 'center',
  },
  statusDivider: {
    width: 1,
    backgroundColor: '#f0f0f0',
  },
  statusLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 5,
    marginBottom: 2,
  },
  statusValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  section: {
    backgroundColor: '#fff',
    marginHorizontal: 15,
    marginBottom: 15,
    borderRadius: 15,
    overflow: 'hidden',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    padding: 20,
    paddingBottom: 10,
    backgroundColor: '#fafafa',
  },
  sectionContent: {
    paddingHorizontal: 10,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 15,
    paddingHorizontal: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#f5f5f5',
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconContainer: {
    width: 40,
    alignItems: 'center',
  },
  menuLabel: {
    fontSize: 16,
    color: '#333',
    marginLeft: 10,
  },
  actionsSection: {
    flexDirection: 'row',
    marginHorizontal: 15,
    marginBottom: 20,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 15,
    borderRadius: 15,
    marginHorizontal: 5,
  },
  backupButton: {
    backgroundColor: '#4A6FFF10',
    borderWidth: 1,
    borderColor: '#4A6FFF30',
  },
  resetButton: {
    backgroundColor: '#FF704310',
    borderWidth: 1,
    borderColor: '#FF704330',
  },
  actionText: {
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 10,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
    marginHorizontal: 15,
    marginBottom: 30,
    padding: 18,
    borderRadius: 15,
    elevation: 2,
  },
  logoutText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FF3B30',
    marginLeft: 10,
  },
  versionText: {
    textAlign: 'center',
    fontSize: 12,
    color: '#999',
    marginBottom: 30,
  },
});