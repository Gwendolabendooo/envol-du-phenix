import React from 'react';
import { View, StatusBar, Image } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Button } from '../components/Button';
import { ThemeSwitch } from '../components/ThemeSwitch';
import { useTheme } from '../contexts/ThemeContext';

const phoenixLogo = require('../../assets/envol-phenix-full.png');

type RootStackParamList = {
  Home: undefined;
  Game: undefined;
};

type HomeScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Home'>;

interface HomeScreenProps {
  navigation: HomeScreenNavigationProp;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
  const { isDark } = useTheme();
  
  const handleStartGame = () => {
    navigation.navigate('Game');
  };

  return (
    <View className="flex-1" style={{ backgroundColor: isDark ? '#1a1a2e' : '#6c5ce7' }}>
      <StatusBar
        barStyle="light-content"
        backgroundColor={isDark ? '#1a1a2e' : '#6c5ce7'}
      />
      
      <View className="absolute top-[60px] right-6 z-10">
        <ThemeSwitch />
      </View>

      <View className="flex-1 items-center justify-center px-10">
        <View className="items-center flex justify-center">
          <Image
            source={phoenixLogo}
            style={{
              width: 300,
              height: 300,
              resizeMode: 'contain',
            }}
          />

          <Button
            title="Commencer"
            variant="playButton"
            onPress={handleStartGame}
          />
        </View>
      </View>
    </View>
  );
};
