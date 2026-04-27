import React from 'react';
import { StyleSheet, View, Text, useWindowDimensions } from 'react-native';
import Svg, { G, Path, Defs, LinearGradient, Stop } from 'react-native-svg';
import { HoverableCard } from './HoverableCard';

export const SymptomTrendsCard = () => {
  const { width: screenWidth } = useWindowDimensions();
  const size = Math.min(screenWidth - 80, 220);
  const strokeWidth = 38;
  const radius = (size - strokeWidth) / 2;
  const center = size / 2;

  // Data matching the reference image with gradient colors
  const data = [
    { label: 'Mood', value: 30, colorStart: '#FBE4E4', colorEnd: '#F4B0B0', id: 'grad-mood' },      // soft pink gradient
    { label: 'Bloating', value: 31, colorStart: '#E8DFF5', colorEnd: '#C8B8E8', id: 'grad-bloat' },   // lavender purple gradient
    { label: 'Fatigue', value: 22, colorStart: '#FAD4D0', colorEnd: '#E8877C', id: 'grad-fatigue' },    // coral/salmon gradient
    { label: 'Acne', value: 17, colorStart: '#A8C9B7', colorEnd: '#7DA490', id: 'grad-acne' },       // muted green gradient
  ];

  // Build arc paths — no gap, no rounded caps
  const arcs: { d: string; id: string; colorStart: string; colorEnd: string; x1: string; y1: string; x2: string; y2: string }[] = [];
  let currentAngle = -90; // start from top

  data.forEach((item) => {
    const angle = (item.value / 100) * 360;
    const startRad = (currentAngle * Math.PI) / 180;
    const endRad = ((currentAngle + angle) * Math.PI) / 180;

    const x1 = radius * Math.cos(startRad);
    const y1 = radius * Math.sin(startRad);
    const x2 = radius * Math.cos(endRad);
    const y2 = radius * Math.sin(endRad);

    const largeArcFlag = angle > 180 ? 1 : 0;
    const d = `M ${x1} ${y1} A ${radius} ${radius} 0 ${largeArcFlag} 1 ${x2} ${y2}`;
    
    // Calculate gradient vector based on the sector angle
    const midAngle = currentAngle + angle / 2;
    const midRad = (midAngle * Math.PI) / 180;
    const gradX1 = 50 - Math.cos(midRad) * 50;
    const gradY1 = 50 - Math.sin(midRad) * 50;
    const gradX2 = 50 + Math.cos(midRad) * 50;
    const gradY2 = 50 + Math.sin(midRad) * 50;

    arcs.push({ 
        d, 
        id: item.id, 
        colorStart: item.colorStart, 
        colorEnd: item.colorEnd,
        x1: `${gradX1}%`,
        y1: `${gradY1}%`,
        x2: `${gradX2}%`,
        y2: `${gradY2}%`
    });
    currentAngle += angle;
  });

  // Label positions (placed around the donut)
  const labelPositions = [
    { top: 20, left: -10 },       // Mood — top-left
    { top: 20, right: -10 },      // Bloating — top-right
    { bottom: 10, right: 0 },     // Fatigue — bottom-right
    { bottom: 20, left: -5 },     // Acne — bottom-left
  ];

  return (
    <HoverableCard style={styles.card}>
      <View style={[styles.container, { width: size, height: size }]}>
        <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
          <Defs>
             {arcs.map((arc, index) => (
                 <LinearGradient key={index} id={arc.id} x1={arc.x1} y1={arc.y1} x2={arc.x2} y2={arc.y2}>
                     <Stop offset="0%" stopColor={arc.colorStart} />
                     <Stop offset="100%" stopColor={arc.colorEnd} />
                 </LinearGradient>
             ))}
          </Defs>
          <G transform={`translate(${center}, ${center})`}>
            {arcs.map((arc, index) => (
              <Path
                key={index}
                d={arc.d}
                fill="none"
                stroke={`url(#${arc.id})`}
                strokeWidth={strokeWidth}
              />
            ))}
          </G>
        </Svg>

        {/* Floating Labels */}
        {data.map((item, index) => (
          <View
            key={index}
            style={[
              styles.labelBox,
              labelPositions[index] as any,
            ]}
          >
            <Text style={styles.percentage}>{item.value}%</Text>
            <Text style={styles.label}>{item.label}</Text>
          </View>
        ))}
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
    alignItems: 'center',
    marginVertical: 10,
  },
  container: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  labelBox: {
    position: 'absolute',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.85)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  percentage: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1C1C1E',
  },
  label: {
    fontSize: 10,
    color: '#8E8E93',
  },
});
