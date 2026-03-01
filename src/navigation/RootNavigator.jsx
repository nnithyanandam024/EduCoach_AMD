import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useAppContext } from '../context/AppContext';
import StackNavigator from './StackNavigator';
import AITutorScreen from '../screens/AITutorScreen';
import FeedbackScreen from '../screens/FeedbackScreen';
import LanguageSettingsScreen from '../screens/LanguageSettingsScreen';
import { COLORS, FONTS, RADIUS, SHADOWS } from '../theme';

import HomeIcon from '../components/icons/home-svgrepo-com.svg';
import BotIcon from '../components/icons/artificial-bot-intelligence-svgrepo-com.svg';
import FeedbackIcon from '../components/icons/feedback-rounded-svgrepo-com.svg';
import LanguageIcon from '../components/icons/language-svgrepo-com.svg';

const Tab = createBottomTabNavigator();

const CustomTabBar = ({ state, descriptors, navigation }) => {
  return (
    <View style={styles.tabBar}>
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const label = options.tabBarLabel || route.name;
        const isFocused = state.index === index;
        const color = isFocused ? COLORS.tabActive : COLORS.tabInactive;

        let IconComponent = HomeIcon;
        if (route.name === 'AITutor') IconComponent = BotIcon;
        else if (route.name === 'Feedback') IconComponent = FeedbackIcon;
        else if (route.name === 'Language') IconComponent = LanguageIcon;

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });
          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };

        return (
          <TouchableOpacity
            key={route.key}
            style={[styles.tabItem, isFocused && styles.tabItemActive]}
            onPress={onPress}
            activeOpacity={0.7}
          >
            <View style={styles.tabIcon}>
              <IconComponent width={22} height={22} fill={color} stroke={color} />
            </View>
            <Text style={[styles.tabLabel, isFocused && styles.tabLabelActive]}>
              {label}
            </Text>
            {isFocused && <View style={styles.tabIndicator} />}
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const MainTabNavigator = () => {
  return (
    <Tab.Navigator
      tabBar={props => <CustomTabBar {...props} />}
      screenOptions={{ headerShown: false }}
    >
      <Tab.Screen
        name="Home"
        component={StackNavigator}
        options={{ tabBarLabel: 'Home' }}
      />
      <Tab.Screen
        name="AITutor"
        component={AITutorScreen}
        options={{ tabBarLabel: 'AI Tutor' }}
      />
      <Tab.Screen
        name="Feedback"
        component={FeedbackScreen}
        options={{ tabBarLabel: 'Feedback' }}
      />
      <Tab.Screen
        name="Language"
        component={LanguageSettingsScreen}
        options={{ tabBarLabel: 'Language' }}
      />
    </Tab.Navigator>
  );
};

const RootNavigator = () => {
  return <MainTabNavigator />;
};

const styles = StyleSheet.create({
  tabBar: {
    flexDirection: 'row',
    backgroundColor: COLORS.surface,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderLight,
    paddingBottom: Platform.OS === 'ios' ? 24 : 8,
    paddingTop: 10,
    ...SHADOWS.elevated,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 2,
    position: 'relative',
  },
  tabItemActive: {},
  tabIcon: {
    fontSize: 20,
    marginBottom: 3,
  },
  tabLabel: {
    fontSize: 10,
    color: COLORS.tabInactive,
    fontWeight: '500',
    fontFamily: FONTS.semiBold,
  },
  tabLabelActive: {
    color: COLORS.tabActive,
    fontWeight: '700',
  },
  tabIndicator: {
    position: 'absolute',
    top: -10,
    width: 24,
    height: 3,
    backgroundColor: COLORS.tabActive,
    borderRadius: RADIUS.full,
  },
});

export default RootNavigator;