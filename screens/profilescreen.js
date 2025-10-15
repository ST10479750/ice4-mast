import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, SafeAreaView } from 'react-native';
import GradientBackground from '../components/gradientbackground';
import CustomButton from '../components/custombutton';
import { Picker } from '@react-native-picker/picker';

export default function ProfileScreen() {
  const [name, setName] = useState('');
  const [favorite, setFavorite] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (!name || !favorite) return;
    setSubmitted(true);
  };

  return (
    <GradientBackground colors={["#11998e", "#38ef7d"]}>
      <SafeAreaView style={styles.safe}>
        <View style={styles.card}>
          <Text style={styles.title}>Tell us about you</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your name"
            placeholderTextColor="#999"
            value={name}
            onChangeText={setName}
          />

          <Text style={styles.label}>Pick a favorite color</Text>
          <View style={styles.pickerBox}>
            <Picker selectedValue={favorite} onValueChange={setFavorite} style={styles.picker}>
              <Picker.Item label="Select..." value="" />
              <Picker.Item label="Red" value="Red" />
              <Picker.Item label="Blue" value="Blue" />
              <Picker.Item label="Green" value="Green" />
              <Picker.Item label="Yellow" value="Yellow" />
              <Picker.Item label="Purple" value="Purple" />
            </Picker>
          </View>

          <CustomButton title="Show message" onPress={handleSubmit} color="#6A11CB" />

          {submitted && (
            <View style={styles.resultCard}>
              <Text style={styles.resultText}>
                Hello, <Text style={styles.highlight}>{name}</Text>! Your favorite color is{' '}
                <Text style={styles.highlight}>{favorite}</Text>.
              </Text>
            </View>
            )}
                  </View>
                </SafeAreaView>
              </GradientBackground>
            );
        }

        const styles = StyleSheet.create({
          safe: { flex: 1 },
          card: {
            margin: 20,
            padding: 18,
            borderRadius: 16,
            backgroundColor: 'rgba(255,255,255,0.9)',
            shadowColor: '#000',
            shadowOpacity: 0.08,
            shadowOffset: { width: 0, height: 6 },
            shadowRadius: 12,
            elevation: 6,
          },
          title: { fontSize: 22, fontWeight: '800', marginBottom: 12, color: '#063c33', alignSelf: 'center' },
          input: {
            backgroundColor: '#FFFFFF',
            borderRadius: 12,
            padding: 12,
            fontSize: 16,
            color: '#000',
            marginBottom: 12,
            borderWidth: 1,
            borderColor: '#E0E0E0',
          },
          label: { color: '#37474F', marginBottom: 8, fontSize: 14 },
          pickerBox: {
            borderRadius: 12,
            overflow: 'hidden',
            backgroundColor: '#fff',
            marginBottom: 14,
            borderWidth: 1,
            borderColor: '#E0E0E0',
          },
          picker: { height: 48 },
          resultCard: {
            marginTop: 14,
            backgroundColor: '#F3F8FF',
            padding: 12,
            borderRadius: 10,
            alignItems: 'center',
          },
          resultText: { color: '#063c33', fontSize: 16 },
          highlight: { fontWeight: '800', color: '#6A11CB' },
        });
