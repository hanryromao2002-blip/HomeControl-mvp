import NetInfo from '@react-native-community/netinfo';
import TcpSocket from 'react-native-tcp-socket';

class WifiControl {
  constructor() {
    this.devices = new Map();
    this.isDiscovering = false;
  }

  // Verificar conexão Wi-Fi
  async checkWifiConnection() {
    const state = await NetInfo.fetch();
    return {
      isConnected: state.isConnected,
      isWifi: state.type === 'wifi',
      ssid: state.details.ssid,
      ipAddress: state.details.ipAddress,
    };
  }

  // Descobrir dispositivos na rede
  async discoverDevices() {
    if (this.isDiscovering) return;
    this.isDiscovering = true;

    const networkInfo = await this.checkWifiConnection();
    if (!networkInfo.isWifi) {
      throw new Error('Conecte-se a uma rede Wi-Fi primeiro');
    }

    const baseIP = networkInfo.ipAddress.substring(
      0,
      networkInfo.ipAddress.lastIndexOf('.')
    );

    const discoveredDevices = [];
    const promises = [];

    // Escanear 1-254 na subnet
    for (let i = 1; i <= 254; i++) {
      const ip = `${baseIP}.${i}`;
      promises.push(this.scanDevice(ip));
    }

    const results = await Promise.allSettled(promises);
    results.forEach((result) => {
      if (result.status === 'fulfilled' && result.value) {
        discoveredDevices.push(result.value);
      }
    });

    this.isDiscovering = false;
    return discoveredDevices;
  }

  // Escanear dispositivo individual
  async scanDevice(ip) {
    return new Promise((resolve) => {
      const timeout = setTimeout(() => {
        resolve(null);
      }, 100);

      // Tentar conectar em portas comuns
      const commonPorts = [80, 8080, 8000, 1883, 8883];

      const client = TcpSocket.createConnection(
        { port: 80, host: ip, timeout: 500 },
        () => {
          clearTimeout(timeout);
          resolve({
            ip,
            name: `Dispositivo ${ip}`,
            type: 'unknown',
            reachable: true,
            port: 80,
          });
          client.destroy();
        }
      );

      client.on('error', () => {
        clearTimeout(timeout);
        resolve(null);
      });
    });
  }

  // Enviar comando para dispositivo
  async sendCommand(ip, port, command) {
    return new Promise((resolve, reject) => {
      const client = TcpSocket.createConnection(
        { port, host: ip, timeout: 3000 },
        () => {
          client.write(command);
          client.destroy();
          resolve(true);
        }
      );

      client.on('error', (error) => {
        reject(new Error(`Falha na conexão: ${error.message}`));
      });

      client.setTimeout(3000, () => {
        client.destroy();
        reject(new Error('Timeout na conexão'));
      });
    });
  }

  // Controle HTTP para dispositivos web
  async httpControl(ip, endpoint, method = 'GET', data = null) {
    try {
      const url = `http://${ip}${endpoint}`;
      const options = {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        timeout: 5000,
      };

      if (data) {
        options.body = JSON.stringify(data);
      }

      const response = await fetch(url, options);
      
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      throw new Error(`Controle HTTP falhou: ${error.message}`);
    }
  }

  // Registrar dispositivo manualmente
  registerDevice(device) {
    this.devices.set(device.ip, {
      ...device,
      lastSeen: Date.now(),
      status: 'unknown',
    });
    return device;
  }

  // Remover dispositivo
  removeDevice(ip) {
    return this.devices.delete(ip);
  }

  // Listar dispositivos registrados
  getDevices() {
    return Array.from(this.devices.values());
  }

  // Verificar status do dispositivo
  async checkDeviceStatus(ip) {
    try {
      const device = this.devices.get(ip);
      if (!device) {
        throw new Error('Dispositivo não encontrado');
      }

      // Tentar ping
      const isReachable = await this.scanDevice(ip);
      device.lastSeen = Date.now();
      device.status = isReachable ? 'online' : 'offline';

      return device;
    } catch (error) {
      throw new Error(`Erro ao verificar status: ${error.message}`);
    }
  }
}

export default new WifiControl();