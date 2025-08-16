import React, { useEffect, useRef, useState } from 'react';
import { View, Text, StatusBar, ImageBackground, Animated, TouchableOpacity, Easing } from 'react-native';
import { BlurView } from 'expo-blur';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Grid } from '../components/Grid';
import { Button } from '../components/Button';
import { ThemeSwitch } from '../components/ThemeSwitch';
import { useGameLogic } from '../hooks/useGameLogic';
import { useTheme } from '../contexts/ThemeContext';

const background = require('../../assets/background-gamescreen.jpg');

// Memoized background container to prevent re-renders
const BackgroundContainer = React.memo(({ children }: { children: React.ReactNode }) => (
  <ImageBackground
    source={background}
    className="flex-1"
    resizeMode="cover"
    style={{ flex: 1 }}
  >
    {children}
  </ImageBackground>
));

type RootStackParamList = {
  Home: undefined;
  Game: undefined;
};

type GameScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Game'>;

interface GameScreenProps {
  navigation: GameScreenNavigationProp;
}

export const GameScreen: React.FC<GameScreenProps> = ({ navigation }) => {
  const { gameState, movePawn, resetGame, revealCurrentCell } = useGameLogic();
  const { colors, isDark } = useTheme();

  const fusionProgress = useRef(new Animated.Value(0)).current;
  const convergenceProgress = useRef(new Animated.Value(0)).current;
  const revealButtonScale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (gameState.isGameWon) {
      Animated.sequence([
        Animated.timing(convergenceProgress, {
          toValue: 1,
          duration: 1200,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: false,
        }),
        Animated.delay(150),
        Animated.timing(fusionProgress, {
          toValue: 1,
          duration: 600,
          easing: Easing.out(Easing.quad),
          useNativeDriver: false,
        }),
      ]).start();
    } else {
      fusionProgress.setValue(0);
      convergenceProgress.setValue(0);
    }
  }, [gameState.isGameWon, fusionProgress, convergenceProgress]);

  const handleGoHome = () => navigation.navigate('Home');
  const handleReset = () => resetGame();
  const handleReveal = () => {
    // Button animation feedback on reveal
    Animated.sequence([
      Animated.timing(revealButtonScale, {
        toValue: 0.9,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(revealButtonScale, {
        toValue: 1.1,
        duration: 150,
        useNativeDriver: true,
      }),
      Animated.timing(revealButtonScale, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();
    
    revealCurrentCell();
  };
  const handleMoveUp = () => movePawn('up');
  const handleMoveDown = () => movePawn('down');
  const handleMoveLeft = () => movePawn('left');
  const handleMoveRight = () => movePawn('right');

  return (
    <BackgroundContainer>
      <StatusBar
        barStyle={isDark ? 'light-content' : 'dark-content'}
        backgroundColor="transparent"
        translucent
      />

      <View className="absolute top-12 left-4 right-4 z-10 flex-row justify-between items-center">
        <Button
          icon="back"
          variant="secondary"
          size="small"
          onPress={handleGoHome}
        />

        <View
          className="rounded-full"
          style={{
            backgroundColor: 'rgba(0, 0, 0, 0.8)',
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.15,
            shadowRadius: 6,
            elevation: 4,
          }}
        >
          <ThemeSwitch />
        </View>
      </View>

      <View className="flex-1 items-center justify-center px-4">
        <View className="mb-8">
          <Button
            icon="rotate"
            variant="secondary"
            size="small"
            onPress={handleReset}
          />
        </View>

        <View style={{ position: 'relative', marginBottom: 40 }}>
          <Grid
            gameState={gameState}
            fusionProgress={fusionProgress}
            convergenceProgress={convergenceProgress}
          />
        </View>

        <View
          className="items-center justify-center"
          style={{
            opacity: gameState.isGameWon ? 0 : 1,
            marginTop: 30,
          }}
        >
          <View style={{ marginBottom: 12, alignItems: 'center' }}>
            <Button
              icon="up"
              variant="directional"
              onPress={handleMoveUp}
              disabled={gameState.isGameWon}
            />
          </View>

          <View
            className="flex-row items-center justify-center"
            style={{
              marginBottom: 12,
              width: 200,
              justifyContent: 'space-between',
            }}
          >
            <Button
              icon="left"
              variant="directional"
              onPress={handleMoveLeft}
              disabled={gameState.isGameWon}
            />

            <Animated.View
              style={{
                transform: [{ scale: revealButtonScale }]
              }}
            >
              <Button
                icon="eye"
                variant="reveal"
                onPress={handleReveal}
                disabled={gameState.isGameWon}
              />
            </Animated.View>

            <Button
              icon="right"
              variant="directional"
              onPress={handleMoveRight}
              disabled={gameState.isGameWon}
            />
          </View>

          <View style={{ alignItems: 'center' }}>
            <Button
              icon="down"
              variant="directional"
              onPress={handleMoveDown}
              disabled={gameState.isGameWon}
            />
          </View>
        </View>
      </View>
    </BackgroundContainer>
  );
};
