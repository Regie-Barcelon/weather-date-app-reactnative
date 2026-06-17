import React, { useEffect, useState } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  ScrollView, 
  SafeAreaView, 
  StatusBar, 
  ActivityIndicator 
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';

// 1. Color Palette constants from your spreadsheet reference
const COLORS = {
  deepCrimson: '#4A0E17',
  darkBurgundy: '#2A080C',
  metallicGold: '#D4AF37',
  pureWhite: '#FFFFFF',
  mediumGray: '#A3A3A3',
  translucentWhite: 'rgba(255,255,255,0.07)',
  softWhiteBorder: 'rgba(255,255,255,0.12)',
  translucentBlack: 'rgba(0,0,0,0.2)',
};

export default function DashboardScreen() {
  const [phTime, setPhTime] = useState('');
  const [phDate, setPhDate] = useState('');

  useEffect(() => {
    const updatePhDateTime = () => {
      const now = new Date();
      const timeFormatter = new Intl.DateTimeFormat('en-US', {
        timeZone: 'Asia/Manila',
        hour: 'numeric',
        minute: 'numeric',
        second: 'numeric',
        hour12: true,
      });
      const dateFormatter = new Intl.DateTimeFormat('en-US', {
        timeZone: 'Asia/Manila',
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      });

      setPhTime(timeFormatter.format(now));
      setPhDate(dateFormatter.format(now));
    };

    updatePhDateTime();
    const interval = setInterval(updatePhDateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <LinearGradient
      // Linear gradient background blending Deep Crimson and Dark Burgundy
      colors={[COLORS.deepCrimson, COLORS.darkBurgundy]}
      style={styles.container}
    >
      {/* StatusBar configured for dark themes */}
      <StatusBar barStyle="light-content" backgroundColor={COLORS.deepCrimson} />
      
      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          
          {/* Header Location */}
          <View style={styles.locationContainer}>
            <Ionicons name="location-sharp" size={14} color={COLORS.metallicGold} />
            <Text style={styles.locationText}>NASUGBU BATANGAS, PH</Text>
          </View>

          {/* Card 1: Current Time */}
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Ionicons name="time-outline" size={14} color={COLORS.metallicGold} />
              <Text style={styles.cardTitle}>CURRENT TIME</Text>
            </View>
            <Text style={styles.timeText}>{phTime}</Text>
            <Text style={styles.dateText}>{phDate}</Text>
          </View>

          {/* Card 2: Weather Updates */}
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Ionicons name="cloudy-night-outline" size={14} color={COLORS.metallicGold} />
              <Text style={styles.cardTitle}>WEATHER UPDATES</Text>
            </View>
            <Text style={styles.weatherTemp}>31°C</Text>
            <Text style={styles.weatherStatus}>Partly Cloudy</Text>
            
            {/* Weather Metrics */}
            <View style={styles.weatherMetricsRow}>
              <View style={styles.metricItem}>
                <Text style={styles.metricLabel}>HUMIDITY</Text>
                <Text style={styles.metricValue}>65%</Text>
              </View>
              <View style={styles.metricItem}>
                <Text style={styles.metricLabel}>WIND</Text>
                <Text style={styles.metricValue}>12 km/h</Text>
              </View>
            </View>
          </View>

          {/* Card 3: React Native Status ("SIR MAGS") */}
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <MaterialCommunityIcons name="react" size={14} color={COLORS.metallicGold} />
              <Text style={styles.cardTitle}>REACT NATIVE</Text>
            </View>
            <Text style={styles.magsText}>Regiee</Text>
          </View>

          {/* Footer Component featuring ActivityIndicator / Live Monitors */}
          <View style={styles.footerContainer}>
            <ActivityIndicator size="small" color={COLORS.metallicGold} style={styles.loader} />
            <Text style={styles.footerText}>REACT NATIVE - LIVE MONITORS</Text>
          </View>

        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}

// 2. Component Architectural Stylesheet
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 40,
    alignItems: 'center',
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.translucentBlack,
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
    marginBottom: 25,
  },
  locationText: {
    color: COLORS.pureWhite,
    fontSize: 10,
    fontWeight: '700',
    marginLeft: 5,
    letterSpacing: 0.5,
  },
  card: {
    width: '100%',
    backgroundColor: COLORS.translucentWhite,
    borderColor: COLORS.softWhiteBorder,
    borderWidth: 1,
    borderRadius: 16,
    padding: 18,
    marginBottom: 16,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  cardTitle: {
    color: COLORS.metallicGold,
    fontSize: 10,
    fontWeight: '800',
    marginLeft: 6,
    letterSpacing: 0.5,
  },
  timeText: {
    color: COLORS.pureWhite,
    fontSize: 26,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
  dateText: {
    color: COLORS.mediumGray,
    fontSize: 11,
    marginTop: 4,
  },
  weatherTemp: {
    color: COLORS.pureWhite,
    fontSize: 36,
    fontWeight: 'bold',
  },
  weatherStatus: {
    color: COLORS.pureWhite,
    fontSize: 13,
    fontWeight: '500',
    marginTop: 2,
  },
  weatherMetricsRow: {
    flexDirection: 'row',
    marginTop: 20,
    borderTopWidth: 1,
    borderTopColor: COLORS.softWhiteBorder,
    paddingTop: 12,
  },
  metricItem: {
    flex: 1,
    alignItems: 'center',
  },
  metricLabel: {
    color: COLORS.mediumGray,
    fontSize: 9,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  metricValue: {
    color: COLORS.pureWhite,
    fontSize: 12,
    fontWeight: '700',
    marginTop: 2,
  },
  magsText: {
    color: COLORS.pureWhite,
    fontSize: 22,
    fontWeight: '900',
    textAlign: 'center',
    letterSpacing: 1,
    paddingVertical: 10,
  },
  footerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
  },
  loader: {
    marginRight: 8,
    transform: [{ scale: 0.8 }],
  },
  footerText: {
    color: COLORS.mediumGray,
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
});