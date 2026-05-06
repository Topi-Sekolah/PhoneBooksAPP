// Versi sederhana untuk test delete tanpa Alert
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { phonebookService } from './api/phonebookService';

export default function DetailScreenSimple({ route, navigation }) {
  const { contact } = route.params || {};
  const [loading, setLoading] = useState(false);

  const handleDeleteDirect = async () => {
    console.log('Direct delete called');
    try {
      setLoading(true);
      console.log('Deleting ID:', contact.idContact);
      await phonebookService.deletePhonebook(contact.idContact);
      console.log('Delete success');
      navigation.goBack();
    } catch (error) {
      console.error('Delete error:', error);
      alert('Error: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text>Contact ID: {contact?.idContact}</Text>
      <Text>Name: {contact?.firstName}</Text>
      
      <TouchableOpacity 
        style={styles.deleteButton} 
        onPress={handleDeleteDirect}
        disabled={loading}
      >
        <Text style={styles.buttonText}>
          {loading ? 'Deleting...' : 'DELETE NOW (No Confirm)'}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },
  deleteButton: {
    backgroundColor: '#F44336',
    padding: 16,
    borderRadius: 8,
    marginTop: 20,
  },
  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold',
  },
});
