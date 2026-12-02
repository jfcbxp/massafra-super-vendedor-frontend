import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { HeaderProps } from './types';
import styles from './styles';

export default function SchedulingHeader({ navigation, dailyTotal, monthlyTotal, dailyPredicted, monthlyPredicted, dailyAbsences, monthlyAbsences, dailyArrivals, monthlyArrivals }: HeaderProps) {
  return (
    <View style={styles.container}>
      <View style={styles.head}>
        <Pressable
          onPress={() => {
            navigation.navigate('Home');
          }}
          data-testid="back-button"
          style={styles.backButton}
        >
          <Text style={styles.icon}>
            🏠
          </Text>
        </Pressable>
        <Text style={styles.title} data-testid="schedule-title">Agendamentos</Text>
        <View style={styles.field}>
          <Text style={styles.text}>
            {dailyTotal}
          </Text>
          <Text style={styles.text}>
            {monthlyTotal}
          </Text>
          <Text style={styles.text}>
            {dailyPredicted}
          </Text>
          <Text style={styles.text}>
            {monthlyPredicted}
          </Text>
          <Text style={styles.text}>
            {dailyAbsences}
          </Text>
          <Text style={styles.text}>
            {monthlyAbsences}
          </Text>
          <Text style={styles.text}>
            {dailyArrivals}
          </Text>
          <Text style={styles.text}>
            {monthlyArrivals}
          </Text>
        </View>
      </View>
    </View>
  );
}
﻿