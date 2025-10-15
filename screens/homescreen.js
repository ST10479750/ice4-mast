import React from 'react';
import { View, Text, Image, StyleSheet, SafeAreaView } from 'react-native';
import GradientBackground from '../components/gradientbackground';
import CustomButton from '../components/custombutton';

export default function HomeScreen({ navigation }) {
  return (
    <GradientBackground colors={["#8E2DE2", "#4A00E0"]}>
      <SafeAreaView style={styles.safe}>
        <View style={styles.card}>
          <Image source={require('../assets/logo.jpeg')} style={styles.logo} />
          <Text style={styles.title}>Welcome to RecapApp</Text>
          <Text style={styles.subtitle}>
            Explore how navigation, state, and input come together beautifully!
          </Text>
          <CustomButton
            title="Go to Profile"
            onPress={() => navigation.navigate('Profile')}
            color="#2575FC"
          />
        </View>
      </SafeAreaView>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  card: {
    flex: 1,
    margin: 20,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.06)',
    padding: 24,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 12,
    elevation: 8,
  },
  logo: {
    width: 140,
    height: 140,
    marginBottom: 20,
    borderRadius: 18,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.12)'
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#FFF',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 15,
    color: 'rgba(255,255,255,0.9)',
    textAlign: 'center',
    marginBottom: 28,
    paddingHorizontal: 10,
  },
});
