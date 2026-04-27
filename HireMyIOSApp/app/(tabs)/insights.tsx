import React from 'react';
import { StyleSheet, ScrollView, View, Text, TouchableOpacity, SafeAreaView } from 'react-native';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { StabilityCard } from '@/components/Insights/StabilityCard';
import { CycleTrendsCard } from '@/components/Insights/CycleTrendsCard';
import { BodyTrendsCard } from '@/components/Insights/BodyTrendsCard';
import { SymptomTrendsCard } from '@/components/Insights/SymptomTrendsCard';
import { LifestyleImpactCard } from '@/components/Insights/LifestyleImpactCard';
import { HoverableButton } from '@/components/Insights/HoverableCard';

export default function InsightsScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <HoverableButton style={styles.iconButton}>
          <MaterialIcons name="grid-view" size={24} color="#A199FF" />
        </HoverableButton>
        <Text style={styles.headerTitle}>Insights</Text>
        <View style={{ width: 40 }} />

      </View>
      
      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.sectionTitle}>Stability Summary</Text>
        <StabilityCard />
        
        <Text style={styles.sectionTitle}>Cycle Trends</Text>
        <CycleTrendsCard />
        
        <Text style={styles.sectionTitle}>Body & Metabolic Trends</Text>
        <BodyTrendsCard />
        
        <Text style={styles.sectionTitle}>Body Signals</Text>
        <Text style={styles.subSectionTitle}>Symptom Trends</Text>
        <Text style={styles.comparisonText}>Compared to last cycle</Text>
        <SymptomTrendsCard />
        
        <Text style={styles.sectionTitle}>Lifestyle Impact</Text>
        <LifestyleImpactCard />
        
        <View style={{ height: 100 }} />
      </ScrollView>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000',
  },
  iconButton: {
    padding: 8,
    backgroundColor: '#F0EFFF',
    borderRadius: 12,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1C1C1E',
    marginTop: 24,
    marginBottom: 16,
  },
  subSectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1C1C1E',
    marginTop: 8,
  },
  comparisonText: {
    fontSize: 14,
    color: '#8E8E93',
    marginBottom: 16,
  },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
});
