import React, { useEffect, useState } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  ScrollView, 
  SafeAreaView, 
  StatusBar, 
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
          <View style={styles.cardsContainer}>
            {/* Header Location */}
            <View style={styles.locationContainer}>
              <Ionicons name="location-sharp" size={16} color={COLORS.metallicGold} />
              <Text style={styles.locationText}>NASUGBU BATANGAS, PH</Text>
            </View>

            {/* Card 1: Current Time */}
            <View style={styles.card}>
              <View style={styles.cardHeader}>
                <Ionicons name="time-outline" size={18} color={COLORS.metallicGold} />
                <Text style={styles.cardTitle}>CURRENT TIME</Text>
              </View>
              <Text style={styles.timeText}>{phTime}</Text>
              <Text style={styles.dateText}>{phDate}</Text>
            </View>

            {/* Card 2: Weather Updates */}
            <View style={styles.card}>
              <View style={styles.cardHeader}>
                <Ionicons name="cloudy-night-outline" size={18} color={COLORS.metallicGold} />
                <Text style={styles.cardTitle}>WEATHER UPDATES</Text>
              </View>
                <Text style={styles.weatherTemp}>31°C</Text>
                <Text style={styles.weatherStatus}>Partly Cloudy</Text>
              
              {/* Weather Metrics */}
              <View style={styles.weatherMetricsRow}>
                <View style={styles.metricCombined}>
                  <View style={styles.metricCol}>
                    <Text style={styles.metricLabel}>HUMIDITY</Text>
                    <Text style={styles.metricValue}>65%</Text>
                  </View>
                  <View style={styles.metricCombinedSeparator} />
                  <View style={styles.metricCol}>
                    <Text style={styles.metricLabel}>WIND</Text>
                    <Text style={styles.metricValue}>12 km/h</Text>
                  </View>
                </View>
              </View>
            </View>

            {/* (Removed separate Humidity/Wind cards) */}

            {/* Card 3: React Native Status ("SIR MAGS") */}
<View style={styles.card}>
  <View style={styles.cardHeader}>
    <MaterialCommunityIcons name="react" size={18} color={COLORS.metallicGold} />
    <Text style={styles.cardTitle}>REACT NATIVE</Text>
  </View>
  <Text style={styles.magsText}>Regiee</Text>
</View>
</View>

{/* Footer Component featuring ActivityIndicator / Live Monitors */}
<View style={styles.footerContainer}>
  {/* Binago ang size sa 18 para terno sa taas */}
  <MaterialCommunityIcons name="react" size={18} color={COLORS.metallicGold} style={styles.footerIcon} /> 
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
    paddingHorizontal: 8,
    paddingTop: 12,
    paddingBottom: 20,
    alignItems: 'center',
    flexGrow: 1,
    justifyContent: 'space-between',
  },
  cardsContainer: {
    alignItems: 'center',
    width: '100%',
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.translucentBlack,
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 20,
    marginBottom: 12,
  },
  locationText: {
    color: COLORS.pureWhite,
    fontSize: 11,
    fontWeight: '700',
    marginLeft: 5,
    letterSpacing: 0.5,
  },
      card: {
        width: '94%',
        alignSelf: 'center',
        maxWidth: 720,
        backgroundColor: COLORS.translucentWhite,
        borderColor: COLORS.softWhiteBorder,
        borderWidth: 1,
        borderRadius: 16,
        paddingVertical: 28,
        paddingHorizontal: 24,
        marginBottom: 10,
        minHeight: 160,
      },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  cardTitle: {
    color: COLORS.metallicGold,
    fontSize: 11,
    fontWeight: '800',
    marginLeft: 6,
    letterSpacing: 0.5,
  },
  timeText: {
    color: COLORS.pureWhite,
    fontSize: 52,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
  dateText: {
    color: COLORS.mediumGray,
    fontSize: 13,
    marginTop: 8,
  },
  weatherTemp: {
    color: COLORS.pureWhite,
    fontSize: 44,
    fontWeight: 'bold',
  },
  weatherStatus: {
    color: COLORS.pureWhite,
    fontSize: 14,
    fontWeight: '500',
    marginTop: 4,
  },
  metricValueLarge: {
    color: COLORS.pureWhite,
    fontSize: 36,
    fontWeight: '800',
    marginTop: 8,
    textAlign: 'center',
  },
  metricSubText: {
    color: COLORS.mediumGray,
    fontSize: 12,
    textAlign: 'center',
    marginTop: 6,
  },
  weatherMetricsRow: {
    flexDirection: 'row',
    marginTop: 24,
    borderTopWidth: 0,
    borderTopColor: 'transparent',
    paddingTop: 12,
    justifyContent: 'space-between',
  },
  metricItem: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: COLORS.darkBurgundy,
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderRadius: 12,
    marginHorizontal: 0,
  },
  metricCombined: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.darkBurgundy,
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 8,
    width: '100%',
    justifyContent: 'center',
  },
  metricCol: {
    flex: 1,
    alignItems: 'center',
  },
  metricCombinedSeparator: {
    width: 1,
    height: 36,
    backgroundColor: COLORS.softWhiteBorder,
    marginHorizontal: 12,
    borderRadius: 1,
  },
  /* metricSeparator removed — using metricCombinedSeparator instead */
  metricLabel: {
    color: COLORS.metallicGold,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  metricValue: {
    color: COLORS.pureWhite,
    fontSize: 14,
    fontWeight: '700',
    marginTop: 4,
  },
  magsText: {
    color: COLORS.pureWhite,
    fontSize: 28,
    fontWeight: '900',
    textAlign: 'center',
    letterSpacing: 1,
    paddingVertical: 12,
  },
  footerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
  },
  
  footerIcon: {
    marginRight: 8,
  },
  footerText: {
    color: COLORS.mediumGray,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
});