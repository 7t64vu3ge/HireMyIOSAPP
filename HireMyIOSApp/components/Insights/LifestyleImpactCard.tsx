import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { LinearGradient } from 'expo-linear-gradient';
import { HoverableCard } from './HoverableCard';

const CATEGORIES = ['Sleep', 'Hydrate', 'Caffeine', 'Exercise'];

// Each row: gradient of 8 cells from darkest to lightest, 0 = empty/gray
// Matching the reference: filled cells use a gradient within the row's color family
const GRID_DATA = [
  [5, 5, 4, 4, 3, 2, 0, 0],   // Sleep — purple gradient
  [5, 4, 3, 0, 0, 0, 0, 0],   // Hydrate — coral/red gradient
  [5, 5, 4, 3, 2, 0, 0, 0],   // Caffeine — green gradient
  [5, 4, 3, 2, 0, 0, 0, 0],   // Exercise — pink gradient
];

// Color palettes for each category (index 0=empty, 1=lightest ... 5=darkest)
const COLOR_MAP: Record<string, string[]> = {
  Sleep:    ['#F2F2F7', '#EFEFFF', '#D8D5FF', '#C0BBFF', '#A199FF', '#7B70FF'],
  Hydrate:  ['#F2F2F7', '#FFF0F0', '#FCE0E0', '#F4B0B0', '#E88A8A', '#E06565'],
  Caffeine: ['#F2F2F7', '#E8F5E9', '#C8E6C9', '#A5D6A7', '#7DA490', '#5B8C6F'],
  Exercise: ['#F2F2F7', '#FFF5F0', '#FFE0D6', '#FFCCB8', '#FFB094', '#FF9470'],
};

export const LifestyleImpactCard = () => {
  return (
    <HoverableCard style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.title}>Correlation Strength</Text>
        <TouchableOpacity style={styles.dropdown}>
          <Text style={styles.dropdownText}>4 months</Text>
          <MaterialIcons name="keyboard-arrow-down" size={14} color="#8E8E93" />
        </TouchableOpacity>
      </View>

      <View style={styles.gridContainer}>
        {CATEGORIES.map((cat, i) => (
          <View key={cat} style={styles.row}>
            <Text style={styles.categoryLabel}>{cat}</Text>
            <View style={styles.boxes}>
              {GRID_DATA[i].map((val, j) => {
                const isFilled = val > 0;
                // For filled boxes, we create a slight gradient using the current shade and the next lighter shade
                const startColor = isFilled ? COLOR_MAP[cat][val] : '#F2F2F7';
                const endColor = isFilled ? (COLOR_MAP[cat][val - 1] || startColor) : '#F2F2F7';

                return (
                  <LinearGradient
                    key={j}
                    colors={[startColor, endColor]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.box}
                  />
                );
              })}
            </View>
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
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1C1C1E',
  },
  dropdown: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F2F2F7',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  dropdownText: {
    fontSize: 12,
    color: '#8E8E93',
    marginRight: 4,
  },
  gridContainer: {
    marginTop: 10,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  categoryLabel: {
    width: 60,
    fontSize: 10,
    color: '#8E8E93',
  },
  boxes: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  box: {
    width: 25,
    height: 25,
    borderRadius: 6,
  },
});
