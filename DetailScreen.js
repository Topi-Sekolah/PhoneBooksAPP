import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { phonebookService } from './api/phonebookService';

export default function DetailScreen({ route, navigation }) {
  const { contact } = route.params || {};
  const isEditMode = contact !== null;

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [status, setStatus] = useState('');
  const [address, setAddress] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (contact) {
      setFirstName(contact.firstName || '');
      setLastName(contact.lastName || '');
      setBirthDate(contact.birthDate || '');
      setPhoneNumber(contact.phoneNumber || '');
      setStatus(contact.status || '');
      setAddress(contact.address || '');
    }
  }, [contact]);

  const handleAddData = async () => {
    if (!firstName || !phoneNumber) {
      Alert.alert('Error', 'First Name and Phone Number are required');
      return;
    }

    try {
      setLoading(true);
      const newPhonebook = {
        firstName,
        lastName,
        birthDate: birthDate || null,
        phoneNumber,
        status,
        address,
      };
      
      await phonebookService.createPhonebook(newPhonebook);
      Alert.alert('Success', 'Data added successfully', [
        { text: 'OK', onPress: () => navigation.goBack() },
      ]);
    } catch (error) {
      Alert.alert('Error', 'Failed to add data. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async () => {
    if (!firstName || !phoneNumber) {
      Alert.alert('Error', 'First Name and Phone Number are required');
      return;
    }

    try {
      setLoading(true);
      const updatedPhonebook = {
        firstName,
        lastName,
        birthDate: birthDate || null,
        phoneNumber,
        status,
        address,
      };
      
      await phonebookService.updatePhonebook(contact.idContact, updatedPhonebook);
      Alert.alert('Success', 'Data updated successfully', [
        { text: 'OK', onPress: () => navigation.goBack() },
      ]);
    } catch (error) {
      Alert.alert('Error', 'Failed to update data. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = () => {
    console.log('handleDelete called - deleting directly');
    performDelete();
  };

  const performDelete = async () => {
    console.log('performDelete started');
    try {
      setLoading(true);
      console.log('Deleting contact with ID:', contact.idContact);
      const result = await phonebookService.deletePhonebook(contact.idContact);
      console.log('Delete successful, result:', result);
      
      setLoading(false);
      Alert.alert('Success', 'Data deleted successfully', [
        { text: 'OK', onPress: () => {
          console.log('Navigating back');
          navigation.goBack();
        }},
      ]);
    } catch (error) {
      console.error('Delete error:', error);
      setLoading(false);
      Alert.alert('Error', `Failed to delete data: ${error.message}`);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.formContainer}>
          {/* Debug Info */}
          <Text style={{ fontSize: 12, color: '#999', marginBottom: 10 }}>
            Mode: {isEditMode ? 'EDIT' : 'CREATE'} | ID: {contact?.idContact || 'N/A'} | Loading: {loading ? 'YES' : 'NO'}
          </Text>
          
          <Text style={styles.label}>First Name</Text>
          <TextInput
            style={styles.input}
            value={firstName}
            onChangeText={setFirstName}
            placeholder="Enter first name"
          />

          <Text style={styles.label}>Last Name</Text>
          <TextInput
            style={styles.input}
            value={lastName}
            onChangeText={setLastName}
            placeholder="Enter last name"
          />

          <Text style={styles.label}>Birth Date</Text>
          <TextInput
            style={styles.input}
            value={birthDate}
            onChangeText={setBirthDate}
            placeholder="YYYY-MM-DD"
          />

          <Text style={styles.label}>Phone Number</Text>
          <TextInput
            style={styles.input}
            value={phoneNumber}
            onChangeText={setPhoneNumber}
            placeholder="Enter phone number"
            keyboardType="phone-pad"
          />

          <Text style={styles.label}>Status</Text>
          <TextInput
            style={styles.input}
            value={status}
            onChangeText={setStatus}
            placeholder="1 for Married, 2 for Single"
            maxLength={1}
            keyboardType="numeric"
          />

          <Text style={styles.label}>Address</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            value={address}
            onChangeText={setAddress}
            placeholder="Enter address"
            multiline
            numberOfLines={3}
          />

          {!isEditMode ? (
            <TouchableOpacity 
              style={[styles.addButton, loading && styles.buttonDisabled]} 
              onPress={handleAddData}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.buttonText}>+ Add Data</Text>
              )}
            </TouchableOpacity>
          ) : (
            <View style={styles.buttonRow}>
              <TouchableOpacity
                style={[styles.button, styles.updateButton, loading && styles.buttonDisabled]}
                onPress={handleUpdate}
                disabled={loading}
              >
                {loading ? (
                  <ActivityIndicator color="#fff" />
                ) : (
                  <Text style={styles.buttonText}>Update</Text>
                )}
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.button, styles.deleteButton]}
                onPress={() => {
                  console.log('Delete button pressed!');
                  handleDelete();
                }}
                disabled={loading}
                activeOpacity={0.7}
              >
                {loading ? (
                  <ActivityIndicator color="#fff" />
                ) : (
                  <Text style={styles.buttonText}>Delete</Text>
                )}
              </TouchableOpacity>
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollContainer: {
    padding: 16,
  },
  formContainer: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
    marginTop: 12,
    color: '#333',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#fff',
  },
  textArea: {
    height: 80,
    textAlignVertical: 'top',
  },
  addButton: {
    backgroundColor: '#2196F3',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 24,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 24,
    gap: 12,
  },
  button: {
    flex: 1,
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  updateButton: {
    backgroundColor: '#FFA500',
  },
  deleteButton: {
    backgroundColor: '#F44336',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  buttonDisabled: {
    opacity: 0.6,
  },
});
