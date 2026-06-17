import React from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface WeatherCardProps {
  temp?: number;
  description?: string;
  humidity?: number;
  windSpeed?: number;
  loading?: boolean;
  error?: string | null;
  lastUpdated?: number | null;
}

const COLORS = {
  metallicGold: '#D4AF37',
  pureWhite: '#FFFFFF',
  mediumGray: '#A3A3A3',
  translucentWhite: 'rgba(255,255,255,0.07)',
  softWhiteBorder: 'rgba(255,255,255,0.12)',
};

export default function WeatherCard({
  temp,
  description,
  humidity,
  windSpeed,
  loading = false,
  error = null,
  lastUpdated = null,
}: WeatherCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <Ionicons name="cloudy-night-outline" size={18} color={COLORS.metallicGold} />
        <Text style={styles.cardTitle}>WEATHER UPDATES</Text>
      </View>

      {loading ? (
        <ActivityIndicator size="small" color={COLORS.metallicGold} />
      ) : error ? (
        <Text style={[styles.weatherStatus, { color: COLORS.mediumGray }]}>{error}</Text>
      ) : (
        <>
          <Text style={styles.weatherTemp}>{temp != null ? `${Math.round(temp)}°C` : '—'}</Text>
          <Text style={styles.weatherStatus}>{description ? description : '—'}</Text>

          {/* Weather Metrics */}
          <View style={styles.weatherMetricsRow}>
            <View style={styles.metricItem}>
              <Text style={styles.metricLabel}>HUMIDITY</Text>
              <Text style={styles.metricValue}>{humidity != null ? `${humidity}%` : '—'}</Text>
            </View>
            <View style={styles.metricItem}>
              <Text style={styles.metricLabel}>WIND</Text>
              <Text style={styles.metricValue}>{windSpeed != null ? `${Math.round(windSpeed)} m/s` : '—'}</Text>
            </View>
          </View>

          {lastUpdated ? (
            <Text style={[styles.dateText, { marginTop: 8 }]}>
              Updated {Math.round((Date.now() - lastUpdated) / 1000)}s ago
            </Text>
          ) : null}
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '100%',
    backgroundColor: COLORS.translucentWhite,
    borderColor: COLORS.softWhiteBorder,
    borderWidth: 1,
    borderRadius: 16,
    padding: 24,
    marginBottom: 16,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  cardTitle: {
    color: COLORS.metallicGold,
    fontSize: 12,
    fontWeight: '800',
    marginLeft: 6,
    letterSpacing: 0.5,
  },
  weatherTemp: {
    color: COLORS.pureWhite,
    fontSize: 48,
    fontWeight: 'bold',
  },
  weatherStatus: {
    color: COLORS.pureWhite,
    fontSize: 15,
    fontWeight: '500',
    marginTop: 2,
  },
  weatherMetricsRow: {
    flexDirection: 'row',
    marginTop: 24,
    borderTopWidth: 1,
    borderTopColor: COLORS.softWhiteBorder,
    paddingTop: 16,
  },
  metricItem: {
    flex: 1,
    alignItems: 'center',
  },
  metricLabel: {
    color: COLORS.mediumGray,
    fontSize: 10,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  metricValue: {
    color: COLORS.pureWhite,
    fontSize: 14,
    fontWeight: '700',
    marginTop: 2,
  },
  dateText: {
    color: COLORS.mediumGray,
    fontSize: 12,
  },
});
