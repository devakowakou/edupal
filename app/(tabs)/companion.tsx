import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSpring,
  withRepeat,
  interpolate,
} from 'react-native-reanimated';
import { Heart, MessageCircle, Smile, Star } from 'lucide-react-native';

const { width } = Dimensions.get('window');

interface Companion {
  id: string;
  name: string;
  description: string;
  mood: 'happy' | 'calm' | 'encouraging' | 'playful';
  color: string;
  avatar: string;
  isActive: boolean;
}

const companions: Companion[] = [
  {
    id: '1',
    name: 'Luna',
    description: 'Ton amie qui t\'aide à rester calme',
    mood: 'calm',
    color: '#9C27B0',
    avatar: '🌙',
    isActive: true,
  },
  {
    id: '2',
    name: 'Sunny',
    description: 'Toujours là pour t\'encourager',
    mood: 'encouraging',
    color: '#FF9800',
    avatar: '☀️',
    isActive: false,
  },
  {
    id: '3',
    name: 'Coeur',
    description: 'Parle de tes émotions avec moi',
    mood: 'happy',
    color: '#E91E63',
    avatar: '💖',
    isActive: false,
  },
];

interface Activity {
  id: string;
  title: string;
  description: string;
  type: 'breathing' | 'drawing' | 'story' | 'game';
  duration: string;
  icon: string;
  color: string;
}

const therapeuticActivities: Activity[] = [
  {
    id: '1',
    title: 'Respiration Magique',
    description: 'Respire avec les bulles colorées',
    type: 'breathing',
    duration: '5 min',
    icon: '🫧',
    color: '#00BCD4',
  },
  {
    id: '2',
    title: 'Dessine tes Émotions',
    description: 'Exprime ce que tu ressens',
    type: 'drawing',
    duration: '10 min',
    icon: '🎨',
    color: '#9C27B0',
  },
  {
    id: '3',
    title: 'Histoire Apaisante',
    description: 'Écoute une belle histoire',
    type: 'story',
    duration: '8 min',
    icon: '📖',
    color: '#4CAF50',
  },
  {
    id: '4',
    title: 'Jeu de la Gratitude',
    description: 'Trouve 3 choses positives',
    type: 'game',
    duration: '3 min',
    icon: '🌟',
    color: '#FF9800',
  },
];

export default function CompanionScreen() {
  const [selectedCompanion, setSelectedCompanion] = useState<string>('1');
  const [currentMood, setCurrentMood] = useState<'happy' | 'sad' | 'calm' | 'excited'>('happy');
  
  const floatAnim = useSharedValue(0);
  const pulseAnim = useSharedValue(1);
  const fadeAnim = useSharedValue(0);

  useEffect(() => {
    floatAnim.value = withRepeat(
      withTiming(1, { duration: 2000 }),
      -1,
      true
    );
    pulseAnim.value = withRepeat(
      withTiming(1.1, { duration: 1500 }),
      -1,
      true
    );
    fadeAnim.value = withTiming(1, { duration: 800 });
  }, []);

  const floatingStyle = useAnimatedStyle(() => {
    return {
      transform: [
        {
          translateY: interpolate(floatAnim.value, [0, 1], [0, -10]),
        },
        {
          scale: pulseAnim.value,
        },
      ],
    };
  });

  const fadeStyle = useAnimatedStyle(() => {
    return {
      opacity: fadeAnim.value,
    };
  });

  const activeCompanion = companions.find(c => c.id === selectedCompanion);

  const renderCompanionCard = (companion: Companion) => {
    const isActive = companion.id === selectedCompanion;
    
    return (
      <TouchableOpacity
        key={companion.id}
        style={[
          styles.companionCard,
          isActive && styles.activeCompanionCard,
        ]}
        onPress={() => setSelectedCompanion(companion.id)}
      >
        <LinearGradient
          colors={isActive ? [companion.color, `${companion.color}CC`] : ['#F5F5F5', '#EEEEEE']}
          style={styles.companionGradient}
        >
          <Text style={styles.companionAvatar}>{companion.avatar}</Text>
          <Text style={[
            styles.companionName,
            { color: isActive ? '#FFFFFF' : '#666666' }
          ]}>
            {companion.name}
          </Text>
        </LinearGradient>
      </TouchableOpacity>
    );
  };

  const renderActivityCard = (activity: Activity, index: number) => {
    const cardAnim = useSharedValue(0);
    
    useEffect(() => {
      cardAnim.value = withTiming(1, { 
        duration: 600,
        delay: index * 100,
      });
    }, []);

    const cardStyle = useAnimatedStyle(() => {
      return {
        opacity: cardAnim.value,
        transform: [
          {
            translateY: interpolate(cardAnim.value, [0, 1], [20, 0]),
          },
        ],
      };
    });

    return (
      <Animated.View key={activity.id} style={cardStyle}>
        <TouchableOpacity style={styles.activityCard}>
          <LinearGradient
            colors={[activity.color, `${activity.color}CC`]}
            style={styles.activityGradient}
          >
            <View style={styles.activityIcon}>
              <Text style={styles.activityIconText}>{activity.icon}</Text>
            </View>
            <View style={styles.activityInfo}>
              <Text style={styles.activityTitle}>{activity.title}</Text>
              <Text style={styles.activityDescription}>{activity.description}</Text>
              <Text style={styles.activityDuration}>{activity.duration}</Text>
            </View>
          </LinearGradient>
        </TouchableOpacity>
      </Animated.View>
    );
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#F3E5F5', '#E8F5E8']}
        style={styles.headerGradient}
      >
        <View style={styles.header}>
          <Animated.View style={fadeStyle}>
            <Text style={styles.welcomeText}>Ton Compagnon 🤗</Text>
            <Text style={styles.subtitle}>Je suis là pour t'aider</Text>
          </Animated.View>
        </View>
      </LinearGradient>

      <ScrollView 
        style={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.companionsSection}>
          <Text style={styles.sectionTitle}>Choisis ton compagnon</Text>
          <View style={styles.companionsList}>
            {companions.map(renderCompanionCard)}
          </View>
        </View>

        {activeCompanion && (
          <View style={styles.activeCompanionSection}>
            <LinearGradient
              colors={[activeCompanion.color, `${activeCompanion.color}CC`]}
              style={styles.activeCompanionGradient}
            >
              <Animated.View style={floatingStyle}>
                <Text style={styles.activeCompanionAvatar}>
                  {activeCompanion.avatar}
                </Text>
              </Animated.View>
              <Text style={styles.activeCompanionName}>
                {activeCompanion.name}
              </Text>
              <Text style={styles.activeCompanionDescription}>
                {activeCompanion.description}
              </Text>
              <TouchableOpacity style={styles.chatButton}>
                <MessageCircle size={20} color="#FFFFFF" />
                <Text style={styles.chatButtonText}>Parler avec {activeCompanion.name}</Text>
              </TouchableOpacity>
            </LinearGradient>
          </View>
        )}

        <View style={styles.moodSection}>
          <Text style={styles.sectionTitle}>Comment te sens-tu ?</Text>
          <View style={styles.moodButtons}>
            {[
              { mood: 'happy', emoji: '😊', label: 'Heureux' },
              { mood: 'sad', emoji: '😢', label: 'Triste' },
              { mood: 'calm', emoji: '😌', label: 'Calme' },
              { mood: 'excited', emoji: '🤩', label: 'Excité' },
            ].map((item) => (
              <TouchableOpacity
                key={item.mood}
                style={[
                  styles.moodButton,
                  currentMood === item.mood && styles.activeMoodButton,
                ]}
                onPress={() => setCurrentMood(item.mood as any)}
              >
                <Text style={styles.moodEmoji}>{item.emoji}</Text>
                <Text style={styles.moodLabel}>{item.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.activitiesSection}>
          <Text style={styles.sectionTitle}>Activités thérapeutiques</Text>
          <View style={styles.activitiesList}>
            {therapeuticActivities.map((activity, index) => 
              renderActivityCard(activity, index)
            )}
          </View>
        </View>

        <View style={styles.encouragementSection}>
          <LinearGradient
            colors={['#E8F5E8', '#C8E6C9']}
            style={styles.encouragementGradient}
          >
            <Heart size={24} color="#4CAF50" />
            <Text style={styles.encouragementTitle}>Tu es formidable !</Text>
            <Text style={styles.encouragementText}>
              N'oublie pas que chaque jour est une nouvelle aventure. 
              Tu peux toujours compter sur moi ! 💚
            </Text>
          </LinearGradient>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFAFA',
  },
  headerGradient: {
    paddingTop: Platform.OS === 'ios' ? 50 : 30,
  },
  header: {
    padding: 20,
    paddingBottom: 30,
  },
  welcomeText: {
    fontSize: 32,
    fontFamily: 'Nunito-Bold',
    color: '#9C27B0',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 18,
    fontFamily: 'Nunito-Regular',
    color: '#666666',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  companionsSection: {
    marginTop: 20,
  },
  sectionTitle: {
    fontSize: 22,
    fontFamily: 'Nunito-Bold',
    color: '#333333',
    marginBottom: 16,
  },
  companionsList: {
    flexDirection: 'row',
    gap: 12,
  },
  companionCard: {
    flex: 1,
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  activeCompanionCard: {
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 8,
  },
  companionGradient: {
    padding: 16,
    alignItems: 'center',
  },
  companionAvatar: {
    fontSize: 32,
    marginBottom: 8,
  },
  companionName: {
    fontSize: 14,
    fontFamily: 'Nunito-SemiBold',
  },
  activeCompanionSection: {
    marginTop: 24,
    borderRadius: 20,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
  },
  activeCompanionGradient: {
    padding: 32,
    alignItems: 'center',
  },
  activeCompanionAvatar: {
    fontSize: 64,
    marginBottom: 16,
  },
  activeCompanionName: {
    fontSize: 24,
    fontFamily: 'Nunito-Bold',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  activeCompanionDescription: {
    fontSize: 16,
    fontFamily: 'Nunito-Regular',
    color: 'rgba(255, 255, 255, 0.9)',
    textAlign: 'center',
    marginBottom: 24,
  },
  chatButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 25,
    gap: 8,
  },
  chatButtonText: {
    fontSize: 16,
    fontFamily: 'Nunito-SemiBold',
    color: '#FFFFFF',
  },
  moodSection: {
    marginTop: 32,
  },
  moodButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  moodButton: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  activeMoodButton: {
    backgroundColor: '#E8F5E8',
    shadowOpacity: 0.2,
  },
  moodEmoji: {
    fontSize: 24,
    marginBottom: 8,
  },
  moodLabel: {
    fontSize: 12,
    fontFamily: 'Nunito-SemiBold',
    color: '#666666',
  },
  activitiesSection: {
    marginTop: 32,
  },
  activitiesList: {
    gap: 12,
  },
  activityCard: {
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  activityGradient: {
    flexDirection: 'row',
    padding: 16,
    alignItems: 'center',
  },
  activityIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  activityIconText: {
    fontSize: 24,
  },
  activityInfo: {
    flex: 1,
  },
  activityTitle: {
    fontSize: 16,
    fontFamily: 'Nunito-Bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  activityDescription: {
    fontSize: 14,
    fontFamily: 'Nunito-Regular',
    color: 'rgba(255, 255, 255, 0.9)',
    marginBottom: 4,
  },
  activityDuration: {
    fontSize: 12,
    fontFamily: 'Nunito-SemiBold',
    color: 'rgba(255, 255, 255, 0.8)',
  },
  encouragementSection: {
    marginTop: 32,
    marginBottom: 24,
    borderRadius: 20,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  encouragementGradient: {
    padding: 24,
    alignItems: 'center',
  },
  encouragementTitle: {
    fontSize: 20,
    fontFamily: 'Nunito-Bold',
    color: '#4CAF50',
    marginTop: 12,
    marginBottom: 8,
  },
  encouragementText: {
    fontSize: 16,
    fontFamily: 'Nunito-Regular',
    color: '#666666',
    textAlign: 'center',
    lineHeight: 24,
  },
});