import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, Text, StyleSheet } from 'react-native';

import DashboardScreen from '../screens/DashboardScreen';
import PropertyListScreen from '../screens/PropertyListScreen';
import LeadsScreen from '../screens/LeadsScreen';
import TransactionsScreen, { CommissionsScreen } from '../screens/TransactionsScreen';
import { colors } from '../utils/theme';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const TabIcon = ({ icon, label, focused }) => (
  <View style={styles.tabIcon}>
    <Text style={styles.icon}>{icon}</Text>
    <Text style={[styles.label, focused && styles.labelFocused]}>{label}</Text>
  </View>
);

const DashboardStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="DashboardMain" component={DashboardScreen} />
  </Stack.Navigator>
);

const PropertyStack = () => (
  <Stack.Navigator>
    <Stack.Screen 
      name="PropertyList" 
      component={PropertyListScreen}
      options={{ headerShown: false }}
    />
  </Stack.Navigator>
);

const LeadStack = () => (
  <Stack.Navigator>
    <Stack.Screen 
      name="LeadList" 
      component={LeadsScreen}
      options={{ headerShown: false }}
    />
  </Stack.Navigator>
);

const TransactionStack = () => (
  <Stack.Navigator>
    <Stack.Screen 
      name="TransactionList" 
      component={TransactionsScreen}
      options={{ headerShown: false }}
    />
  </Stack.Navigator>
);

const TabNavigator = () => (
  <Tab.Navigator
    screenOptions={{
      headerShown: false,
      tabBarStyle: styles.tabBar,
      tabBarShowLabel: false,
    }}
  >
    <Tab.Screen
      name="Dashboard"
      component={DashboardStack}
      options={{
        tabBarIcon: ({ focused }) => <TabIcon icon="🏠" label="Home" focused={focused} />,
      }}
    />
    <Tab.Screen
      name="Properties"
      component={PropertyStack}
      options={{
        tabBarIcon: ({ focused }) => <TabIcon icon="🏡" label="Properties" focused={focused} />,
      }}
    />
    <Tab.Screen
      name="Leads"
      component={LeadStack}
      options={{
        tabBarIcon: ({ focused }) => <TabIcon icon="👥" label="Leads" focused={focused} />,
      }}
    />
    <Tab.Screen
      name="Transactions"
      component={TransactionStack}
      options={{
        tabBarIcon: ({ focused }) => <TabIcon icon="💼" label="Deals" focused={focused} />,
      }}
    />
  </Tab.Navigator>
);

export const AppNavigator = () => (
  <NavigationContainer>
    <TabNavigator />
  </NavigationContainer>
);

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    height: 70,
    paddingBottom: 8,
    paddingTop: 8,
  },
  tabIcon: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    fontSize: 20,
  },
  label: {
    fontSize: 10,
    color: colors.textSecondary,
    marginTop: 2,
  },
  labelFocused: {
    color: colors.primary,
    fontWeight: '600',
  },
});

export default AppNavigator;
