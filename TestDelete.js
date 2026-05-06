import React from 'react';
import { View, Button, Alert } from 'react-native';
import { phonebookService } from './api/phonebookService';

export default function TestDelete() {
  const testDelete = async () => {
    try {
      console.log('Testing delete...');
      const result = await phonebookService.deletePhonebook(1); // Ganti dengan ID yang valid
      console.log('Delete result:', result);
      Alert.alert('Success', 'Delete berhasil!');
    } catch (error) {
      console.error('Delete error:', error);
      Alert.alert('Error', error.message);
    }
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 20 }}>
      <Button title="Test Delete ID 1" onPress={testDelete} />
    </View>
  );
}
