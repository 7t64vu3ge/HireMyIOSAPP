import React from 'react';
import { StyleSheet, View, Text, useWindowDimensions } from 'react-native';
import Svg, { Path, Defs, LinearGradient, Stop, Circle, Line } from 'react-native-svg';
import { HoverableCard } from './HoverableCard';

export const StabilityCard = () => {
  const { width: screenWidth } = useWindowDimensions();
  const cardWidth = Math.max(screenWidth - 40, 100);
  const chartWidth = Math.max(cardWidth - 40, 60);

  return (
    <HoverableCard style={styles.card}>
      <Text style={styles.description}>Based on your recent logs and symptom patterns.</Text>
      
      <View style={styles.scoreContainer}>
        <Text style={styles.scoreLabel}>Stability Score</Text>
        <Text style={styles.scoreValue}>78%</Text>
      </View>

      <View style={styles.chartContainer}>
        <View style={styles.tooltip}>
          <Text style={styles.tooltipText}>Stability Improving</Text>
        </View>

        <Svg width={chartWidth} height={120} viewBox="0 0 300 120">
          <Defs>
            <LinearGradient id="stabilityGrad" x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0%" stopColor="#A199FF" stopOpacity="0.4" />
              <Stop offset="100%" stopColor="#A199FF" stopOpacity="0" />
            </LinearGradient>
            <LinearGradient id="stabilityGrad2" x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0%" stopColor="#D8D5FF" stopOpacity="0.3" />
              <Stop offset="100%" stopColor="#D8D5FF" stopOpacity="0" />
            </LinearGradient>
          </Defs>

          {/* Background Areas */}
          <Path
            d="M0 100 Q 75 90, 150 70 T 300 40 L 300 120 L 0 120 Z"
            fill="url(#stabilityGrad)"
          />
          <Path
            d="M0 110 Q 75 105, 150 95 T 300 80 L 300 120 L 0 120 Z"
            fill="url(#stabilityGrad2)"
          />

          {/* The Main Line */}
          <Path
            d="M0 100 Q 75 90, 150 70 T 300 40"
            fill="none"
            stroke="#A199FF"
            strokeWidth="3"
          />

          {/* Marker and Dotted Line */}
          <Line
            x1="225"
            y1="55"
            x2="225"
            y2="100"
            stroke="#A199FF"
            strokeWidth="1"
            strokeDasharray="4,4"
          />
          <Circle cx="225" cy="55" r="4" fill="#A199FF" />
          <Circle cx="225" cy="55" r="8" fill="#A199FF" fillOpacity="0.2" />
        </Svg>

        <View style={styles.xAxis}>
          <Text style={styles.xLabel}>Jan</Text>
          <Text style={styles.xLabel}>Feb</Text>
          <Text style={[styles.xLabel, styles.activeLabel]}>Mar</Text>
          <Text style={styles.xLabel}>Apr</Text>
        </View>
      </View>
    </HoverableCard>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  description: {
    fontSize: 14,
    color: '#8E8E93',
    lineHeight: 20,
    marginBottom: 20,
  },
  scoreContainer: {
    marginBottom: 10,
  },
  scoreLabel: {
    fontSize: 16,
    color: '#1C1C1E',
    fontWeight: '500',
  },
  scoreValue: {
    fontSize: 32,
    fontWeight: '700',
    color: '#1C1C1E',
  },
  chartContainer: {
    marginTop: 10,
    alignItems: 'center',
  },
  tooltip: {
    backgroundColor: '#1C1C1E',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    position: 'absolute',
    top: -10,
    right: 40,
    zIndex: 10,
  },
  tooltipText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: '600',
  },
  xAxis: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginTop: 10,
    paddingHorizontal: 10,
  },
  xLabel: {
    fontSize: 12,
    color: '#8E8E93',
  },
  activeLabel: {
    color: '#1C1C1E',
    fontWeight: '700',
  },
});
