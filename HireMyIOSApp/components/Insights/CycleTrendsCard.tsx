import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import Svg, { Line, Path, Circle } from 'react-native-svg';
import { HoverableCard } from './HoverableCard';

const TREND_DATA = [
  { month: 'Jan', value: 28, h: 110, pinkH: 30, greenH: 35, greenBottom: 45 },
  { month: 'Feb', value: 30, h: 130, pinkH: 45, greenH: 35, greenBottom: 65 },
  { month: 'Mar', value: 28, h: 110, pinkH: 35, greenH: 35, greenBottom: 50 },
  { month: 'Apr', value: 32, h: 150, pinkH: 35, greenH: 35, greenBottom: 75 },
  { month: 'May', value: 28, h: 110, pinkH: 35, greenH: 35, greenBottom: 50 },
  { month: 'Jun', value: 28, h: 110, pinkH: 30, greenH: 35, greenBottom: 40 },
];

export const CycleTrendsCard = () => {
  return (
    <HoverableCard style={styles.card}>
      <View style={styles.container}>
        <TouchableOpacity style={styles.arrowButton}>
          <MaterialIcons name="chevron-left" size={16} color="#A199FF" />
        </TouchableOpacity>
        
        <View style={styles.chartContainer}>
          {/* Background Dotted Lines */}
          <View style={styles.gridLinesContainer}>
            <Svg height="100%" width="100%" style={StyleSheet.absoluteFill}>
              <Line x1="0" y1="20%" x2="100%" y2="20%" stroke="#E5E5E5" strokeWidth="1.5" strokeDasharray="4 4" />
              <Line x1="0" y1="60%" x2="100%" y2="60%" stroke="#E5E5E5" strokeWidth="1.5" strokeDasharray="4 4" />
              <Line x1="0" y1="90%" x2="100%" y2="90%" stroke="#E5E5E5" strokeWidth="1.5" strokeDasharray="4 4" />
            </Svg>
          </View>

          <View style={styles.barsWrapper}>
            {TREND_DATA.map((item, index) => (
              <View key={index} style={styles.barColumn}>
                
                <View style={styles.barArea}>
                  <Text style={[styles.barValue, { bottom: item.h + 8 }]}>{item.value}</Text>
                  
                  <View style={[styles.barBackground, { height: item.h }]}>
                    {/* Green Section */}
                    <View style={[styles.greenSegment, { height: item.greenH, bottom: item.greenBottom }]}>
                      <Svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                        <Circle cx="6" cy="6" r="1.5" stroke="white" strokeWidth="1" />
                        <Circle cx="6" cy="6" r="4" stroke="white" strokeWidth="0.8" strokeDasharray="1.5, 1.5" />
                      </Svg>
                    </View>

                    {/* Pink Section */}
                    <View style={[styles.pinkSegment, { height: item.pinkH }]}>
                       <Svg width="10" height="12" viewBox="0 0 10 12" fill="none" style={{ marginBottom: 6 }}>
                          <Path d="M5 0.5C5 0.5 1 4.5 1 7.5C1 9.70914 2.79086 11.5 5 11.5C7.20914 11.5 9 9.70914 9 7.5C9 4.5 5 0.5 5 0.5Z" stroke="white" strokeWidth="0.8"/>
                       </Svg>
                    </View>
                  </View>
                </View>
                
                <Text style={styles.monthLabel}>{item.month}</Text>
              </View>
            ))}
          </View>
        </View>

        <TouchableOpacity style={styles.arrowButton}>
          <MaterialIcons name="chevron-right" size={16} color="#A199FF" />
        </TouchableOpacity>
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
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  arrowButton: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#D8D5FF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  chartContainer: {
    flex: 1,
    height: 220,
    marginHorizontal: 10,
    position: 'relative',
  },
  gridLinesContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 1,
  },
  barsWrapper: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    zIndex: 2,
    paddingBottom: 25, // space for the month labels below the line
  },
  barColumn: {
    alignItems: 'center',
    justifyContent: 'flex-end',
    height: '100%',
    width: 24,
  },
  barArea: {
    alignItems: 'center',
    justifyContent: 'flex-end',
    flex: 1,
    width: '100%',
    position: 'relative',
    paddingBottom: 2, // slightly adjust so the bottom aligns with the dashed line at 90%
  },
  barValue: {
    position: 'absolute',
    fontSize: 14,
    fontWeight: '700',
    color: '#1C1C1E',
  },
  barBackground: {
    width: 16,
    borderRadius: 8,
    backgroundColor: '#C0B6DF', // light purple base
    position: 'relative',
    overflow: 'hidden',
  },
  greenSegment: {
    position: 'absolute',
    width: '100%',
    backgroundColor: '#739080', // dark green overlay
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  pinkSegment: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    backgroundColor: '#F09999', // soft red/pink overlay
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  monthLabel: {
    fontSize: 12,
    color: '#1C1C1E',
    marginTop: 8,
    position: 'absolute',
    bottom: 0,
  },
});
