import React, { useState } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, useWindowDimensions } from 'react-native';
import Svg, { Path, Circle, Defs, LinearGradient, Stop } from 'react-native-svg';
import { HoverableCard } from './HoverableCard';

export const BodyTrendsCard = () => {
  const [activeTab, setActiveTab] = useState('Monthly');
  const { width: screenWidth } = useWindowDimensions();
  const chartWidth = Math.max(screenWidth - 100, 100);

  return (
    <HoverableCard style={styles.card}>
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Your weight</Text>
          <Text style={styles.subtitle}>in kg</Text>
        </View>
        <View style={styles.toggle}>
          <TouchableOpacity 
            style={[styles.toggleItem, activeTab === 'Monthly' && styles.toggleActive]}
            onPress={() => setActiveTab('Monthly')}
          >
            <Text style={[styles.toggleText, activeTab === 'Monthly' && styles.toggleTextActive]}>Monthly</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.toggleItem, activeTab === 'Weekly' && styles.toggleActive]}
            onPress={() => setActiveTab('Weekly')}
          >
            <Text style={[styles.toggleText, activeTab === 'Weekly' && styles.toggleTextActive]}>Weekly</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.chartContainer}>
        <View style={styles.yAxis}>
          <Text style={styles.yLabel}>75</Text>
          <Text style={styles.yLabel}>50</Text>
          <Text style={styles.yLabel}>25</Text>
        </View>
        
        <View style={{ flex: 1 }}>
          <Svg width={chartWidth} height={150} viewBox="0 0 300 150">
            <Defs>
              <LinearGradient id="weightGradient" x1="0" y1="0" x2="0" y2="1">
                <Stop offset="0%" stopColor="#F4B0B0" stopOpacity="0.3" />
                <Stop offset="100%" stopColor="#F4B0B0" stopOpacity="0" />
              </LinearGradient>
            </Defs>

            <Path
              d="M0 130 Q 30 110, 60 120 T 120 115 T 180 100 T 240 40 T 300 80 L 300 150 L 0 150 Z"
              fill="url(#weightGradient)"
            />
            
            <Path
              d="M0 130 Q 30 110, 60 120 T 120 115 T 180 100 T 240 40 T 300 80"
              fill="none"
              stroke="#F4B0B0"
              strokeWidth="2"
            />

            {[0, 60, 120, 180, 240, 300].map((x, i) => {
              const yValues = [130, 120, 115, 100, 40, 80];
              return (
                <Circle 
                  key={i} 
                  cx={x} 
                  cy={yValues[i]} 
                  r="4" 
                  fill="#FFF" 
                  stroke="#F4B0B0" 
                  strokeWidth="2" 
                />
              );
            })}
          </Svg>

          <View style={styles.xAxis}>
            <Text style={styles.xLabel}>Jan</Text>
            <Text style={styles.xLabel}>Feb</Text>
            <Text style={styles.xLabel}>Mar</Text>
            <Text style={styles.xLabel}>Apr</Text>
            <Text style={styles.xLabel}>May</Text>
          </View>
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1C1C1E',
  },
  subtitle: {
    fontSize: 12,
    color: '#8E8E93',
  },
  toggle: {
    flexDirection: 'row',
    backgroundColor: '#F2F2F7',
    borderRadius: 10,
    padding: 2,
  },
  toggleItem: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  toggleActive: {
    backgroundColor: '#000',
  },
  toggleText: {
    fontSize: 12,
    color: '#8E8E93',
    fontWeight: '500',
  },
  toggleTextActive: {
    color: '#FFF',
  },
  chartContainer: {
    flexDirection: 'row',
    height: 180,
  },
  yAxis: {
    justifyContent: 'space-between',
    paddingBottom: 30,
    marginRight: 10,
  },
  yLabel: {
    fontSize: 10,
    color: '#8E8E93',
  },
  xAxis: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  xLabel: {
    fontSize: 10,
    color: '#8E8E93',
  },
});
