import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, Alert, ScrollView
} from 'react-native';

export default function App() {
  const [balance, setBalance] = useState(1000);
  const [amount, setAmount] = useState('');
  const [type, setType] = useState('BUY');

  const requestTrade = () => {
    const coins = Number(amount);

    if (!coins || coins <= 0) {
      Alert.alert('Error', 'Enter a valid coin amount');
      return;
    }

    Alert.alert(
      'WIN VIDEO',
      type + ' request created. Admin approval is required.'
    );

    setAmount('');
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.logo}>WIN VIDEO</Text>
      <Text style={styles.subtitle}>COIN TRADING</Text>

      <View style={styles.wallet}>
        <Text style={styles.label}>My Coin Balance</Text>
        <Text style={styles.coins}>🪙 {balance}</Text>
        <Text style={styles.label}>WIN VIDEO Coins</Text>
      </View>

      <Text style={styles.heading}>Buy or Sell Coins</Text>

      <View style={styles.row}>
        <TouchableOpacity
          style={[styles.choice, type === 'BUY' && styles.active]}
          onPress={() => setType('BUY')}
        >
          <Text style={styles.buttonText}>BUY COINS</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.choice, type === 'SELL' && styles.active]}
          onPress={() => setType('SELL')}
        >
          <Text style={styles.buttonText}>SELL COINS</Text>
        </TouchableOpacity>
      </View>

      <TextInput
        style={styles.input}
        placeholder="Enter coin amount"
        placeholderTextColor="#aaa"
        keyboardType="numeric"
        value={amount}
        onChangeText={setAmount}
      />

      <TouchableOpacity
        style={styles.submit}
        onPress={requestTrade}
      >
        <Text style={styles.buttonText}>
          SEND TO ADMIN
        </Text>
      </TouchableOpacity>

      <View style={styles.info}>
        <Text style={styles.infoTitle}>Admin Approval</Text>
        <Text style={styles.infoText}>
          All coin buying and selling requests
          require Admin approval.
        </Text>
      </View>

      <Text style={styles.footer}>
        WIN VIDEO © 2026
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#170b29',
    padding: 20
  },
  logo: {
    color: '#ff4fa3',
    fontSize: 34,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 45
  },
  subtitle: {
    color: 'white',
    textAlign: 'center',
    marginBottom: 25
  },
  wallet: {
    backgroundColor: '#39204f',
    padding: 25,
    borderRadius: 18,
    alignItems: 'center'
  },
  label: {
    color: 'white',
    fontSize: 16
  },
  coins: {
    color: '#ffd45c',
    fontSize: 35,
    fontWeight: 'bold',
    margin: 12
  },
  heading: {
    color: 'white',
    fontSize: 22,
    fontWeight: 'bold',
    marginTop: 30,
    marginBottom: 15
  },
  row: {
    flexDirection: 'row',
    gap: 10
  },
  choice: {
    flex: 1,
    backgroundColor: '#49335e',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center'
  },
  active: {
    backgroundColor: '#e83e91'
  },
  input: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 12,
    marginTop: 20,
    fontSize: 16
  },
  submit: {
    backgroundColor: '#e83e91',
    padding: 17,
    borderRadius: 12,
    marginTop: 18,
    alignItems: 'center'
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold'
  },
  info: {
    backgroundColor: '#302044',
    padding: 20,
    borderRadius: 12,
    marginTop: 25
  },
  infoTitle: {
    color: '#ffd45c',
    fontSize: 18,
    fontWeight: 'bold'
  },
  infoText: {
    color: 'white',
    marginTop: 8
  },
  footer: {
    color: 'white',
    textAlign: 'center',
    margin: 30
  }
});