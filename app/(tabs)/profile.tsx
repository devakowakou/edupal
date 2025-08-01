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
  interpolate,
} from 'react-native-reanimated';
import { 
  User, 
  Trophy, 
  Target, 
  Calendar, 
  Star, 
  Award,
  BookOpen,
  Heart,
  Settings,
  Globe
} from 'lucide-react-native';

const { width } = Dimensions.get('window');

interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  isUnlocked: boolean;
  progress: number;
}

const achievements: Achievement[] = [
  {
    id: '1',
    title: 'Premier Pas',
    description: 'Première leçon terminée',
    icon: '🎉',
    color: '#4CAF50',
    isUnlocked: true,
    progress: 100,
  },
  {
    id: '2',
    title: 'Lecteur Assidu',
    description: 'Terminé 5 leçons',
    icon: '📚',
    color: '#2196F3',
    isUnlocked: true,
    progress: 100,
  },
  {
    id: '3',
    title: 'Artiste en Herbe',
    description: 'Terminé 3 exercices de dessin',
    icon: '🎨',
    color: '#9C27B0',
    isUnlocked: false,
    progress: 66,
  },
  {
    id: '4',
    title: 'Mathématicien',
    description: 'Réussi tous les quiz de maths',
    icon: '🧮',
    color: '#FF9800',
    isUnlocked: false,
    progress: 25,
  },
];

interface Stats {
  lessonsCompleted: number;
  totalLessons: number;
  exercisesCompleted: number;
  totalExercises: number;
  streakDays: number;
  totalPoints: number;
}

const userStats: Stats = {
  lessonsCompleted: 8,
  totalLessons: 12,
  exercisesCompleted: 5,
  totalExercises: 8,
  streakDays: 3,
  totalPoints: 425,
};

export default function ProfileScreen() {
  const [userName, setUserName] = useState('Alex');
  const [selectedLanguage, setSelectedLanguage] = useState('Français');
  
  const fadeAnim = useSharedValue(0);
  const slideAnim = useSharedValue(30);

  useEffect(() => {
    fadeAnim.value = withTiming(1, { duration: 800 });
    slideAnim.value = withSpring(0, { damping: 15 });
  }, []);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      opacity: fadeAnim.value,
      transform: [
        {
          translateY: slideAnim.value,
        },
      ],
    };
  });

  const renderAchievement = (achievement: Achievement, index: number) => {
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
      <Animated.View key={achievement.id} style={cardStyle}>
        <View style={[
          styles.achievementCard,
          !achievement.isUnlocked && styles.lockedAchievement
        ]}>
          <LinearGradient
            colors={achievement.isUnlocked ? 
              [achievement.color, `${achievement.color}CC`] : 
              ['#F5F5F5', '#E0E0E0']
            }
            style={styles.achievementGradient}
          >
            <View style={styles.achievementIcon}>
              <Text style={[
                styles.achievementIconText,
                !achievement.isUnlocked && styles.lockedIcon
              ]}>
                {achievement.icon}
              </Text>
            </View>
            <View style={styles.achievementInfo}>
              <Text style={[
                styles.achievementTitle,
                { color: achievement.isUnlocked ? '#FFFFFF' : '#999999' }
              ]}>
                {achievement.title}
              </Text>
              <Text style={[
                styles.achievementDescription,
                { color: achievement.isUnlocked ? 'rgba(255, 255, 255, 0.9)' : '#CCCCCC' }
              ]}>
                {achievement.description}
              </Text>
              {!achievement.isUnlocked && (
                <View style={styles.progressContainer}>
                  <View style={styles.progressBar}>
                    <View 
                      style={[
                        styles.progressFill,
                        { width: `${achievement.progress}%` }
                      ]}
                    />
                  </View>
                  <Text style={styles.progressText}>{achievement.progress}%</Text>
                </View>
              )}
            </View>
            {achievement.isUnlocked && (
              <View style={styles.unlockedBadge}>
                <Trophy size={16} color="#FFD700" />
              </View>
            )}
          </LinearGradient>
        </View>
      </Animated.View>
    );
  };

  const renderStatCard = (icon: any, title: string, value: string, color: string) => {
    const IconComponent = icon;
    return (
      <View style={styles.statCard}>
        <LinearGradient
          colors={[color, `${color}CC`]}
          style={styles.statGradient}
        >
          <IconComponent size={24} color="#FFFFFF" />
          <Text style={styles.statValue}>{value}</Text>
          <Text style={styles.statTitle}>{title}</Text>
        </LinearGradient>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#E3F2FD', '#F3E5F5']}
        style={styles.headerGradient}
      >
        <View style={styles.header}>
          <Animated.View style={animatedStyle}>
            <View style={styles.profileHeader}>
              <View style={styles.avatarContainer}>
                <LinearGradient
                  colors={['#1976D2', '#42A5F5']}
                  style={styles.avatar}
                >
                  <User size={40} color="#FFFFFF" />
                </LinearGradient>
                <View style={styles.profileInfo}>
                  <Text style={styles.userName}>{userName}</Text>
                  <Text style={styles.userLevel}>Niveau Explorateur</Text>
                </View>
              </View>
              <TouchableOpacity style={styles.settingsButton}>
                <Settings size={24} color="#666666" />
              </TouchableOpacity>
            </View>
          </Animated.View>
        </View>
      </LinearGradient>

      <ScrollView 
        style={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.statsSection}>
          <Text style={styles.sectionTitle}>Mes Statistiques</Text>
          <View style={styles.statsGrid}>
            {renderStatCard(
              BookOpen,
              'Leçons',
              `${userStats.lessonsCompleted}/${userStats.totalLessons}`,
              '#4CAF50'
            )}
            {renderStatCard(
              Target,
              'Exercices',
              `${userStats.exercisesCompleted}/${userStats.totalExercises}`,
              '#2196F3'
            )}
            {renderStatCard(
              Calendar,
              'Série',
              `${userStats.streakDays} jours`,
              '#FF9800'
            )}
            {renderStatCard(
              Star,
              'Points',
              `${userStats.totalPoints}`,
              '#9C27B0'
            )}
          </View>
        </View>

        <View style={styles.achievementsSection}>
          <Text style={styles.sectionTitle}>Mes Réussites</Text>
          <View style={styles.achievementsList}>
            {achievements.map((achievement, index) => 
              renderAchievement(achievement, index)
            )}
          </View>
        </View>

        <View style={styles.settingsSection}>
          <Text style={styles.sectionTitle}>Paramètres</Text>
          
          <View style={styles.settingItem}>
            <View style={styles.settingInfo}>
              <Globe size={20} color="#666666" />
              <Text style={styles.settingLabel}>Langue</Text>
            </View>
            <TouchableOpacity style={styles.settingValue}>
              <Text style={styles.settingValueText}>{selectedLanguage}</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.settingItem}>
            <View style={styles.settingInfo}>
              <Heart size={20} color="#666666" />
              <Text style={styles.settingLabel}>Compagnon Actif</Text>
            </View>
            <TouchableOpacity style={styles.settingValue}>
              <Text style={styles.settingValueText}>Luna 🌙</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.settingItem}>
            <View style={styles.settingInfo}>
              <Award size={20} color="#666666" />
              <Text style={styles.settingLabel}>Notifications</Text>
            </View>
            <TouchableOpacity style={styles.settingValue}>
              <Text style={styles.settingValueText}>Activées</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.encouragementSection}>
          <LinearGradient
            colors={['#E8F5E8', '#C8E6C9']}
            style={styles.encouragementGradient}
          >
            <Text style={styles.encouragementIcon}>🎯</Text>
            <Text style={styles.encouragementTitle}>Continue comme ça !</Text>
            <Text style={styles.encouragementText}>
              Tu as terminé 8 leçons cette semaine. 
              Encore 4 leçons pour débloquer le badge "Super Apprenant" !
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
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  avatarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  profileInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 24,
    fontFamily: 'Nunito-Bold',
    color: '#1976D2',
    marginBottom: 4,
  },
  userLevel: {
    fontSize: 14,
    fontFamily: 'Nunito-Regular',
    color: '#666666',
  },
  settingsButton: {
    padding: 8,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  statsSection: {
    marginTop: 20,
  },
  sectionTitle: {
    fontSize: 22,
    fontFamily: 'Nunito-Bold',
    color: '#333333',
    marginBottom: 16,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  statCard: {
    flex: 1,
    minWidth: (width - 56) / 2,
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  statGradient: {
    padding: 16,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 20,
    fontFamily: 'Nunito-Bold',
    color: '#FFFFFF',
    marginTop: 8,
    marginBottom: 4,
  },
  statTitle: {
    fontSize: 12,
    fontFamily: 'Nunito-SemiBold',
    color: 'rgba(255, 255, 255, 0.9)',
  },
  achievementsSection: {
    marginTop: 32,
  },
  achievementsList: {
    gap: 12,
  },
  achievementCard: {
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  lockedAchievement: {
    opacity: 0.7,
  },
  achievementGradient: {
    flexDirection: 'row',
    padding: 16,
    alignItems: 'center',
  },
  achievementIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  achievementIconText: {
    fontSize: 24,
  },
  lockedIcon: {
    opacity: 0.5,
  },
  achievementInfo: {
    flex: 1,
  },
  achievementTitle: {
    fontSize: 16,
    fontFamily: 'Nunito-Bold',
    marginBottom: 4,
  },
  achievementDescription: {
    fontSize: 14,
    fontFamily: 'Nunito-Regular',
    marginBottom: 8,
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  progressBar: {
    flex: 1,
    height: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: 2,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#4CAF50',
    borderRadius: 2,
  },
  progressText: {
    fontSize: 10,
    fontFamily: 'Nunito-SemiBold',
    color: '#999999',
  },
  unlockedBadge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  settingsSection: {
    marginTop: 32,
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  settingInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  settingLabel: {
    fontSize: 16,
    fontFamily: 'Nunito-Regular',
    color: '#333333',
  },
  settingValue: {
    padding: 8,
  },
  settingValueText: {
    fontSize: 14,
    fontFamily: 'Nunito-SemiBold',
    color: '#666666',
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
  encouragementIcon: {
    fontSize: 32,
    marginBottom: 12,
  },
  encouragementTitle: {
    fontSize: 20,
    fontFamily: 'Nunito-Bold',
    color: '#4CAF50',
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