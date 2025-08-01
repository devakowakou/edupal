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
import { BookOpen, CircleCheck as CheckCircle, Award, Zap } from 'lucide-react-native';

const { width } = Dimensions.get('window');

interface Exercise {
  id: string;
  title: string;
  description: string;
  type: 'quiz' | 'drawing' | 'memory' | 'puzzle';
  difficulty: 'Facile' | 'Moyen' | 'Difficile';
  points: number;
  isCompleted: boolean;
  color: string;
  icon: string;
}

const exercises: Exercise[] = [
  {
    id: '1',
    title: 'Trace les Lettres',
    description: 'Apprends à écrire l\'alphabet en traçant',
    type: 'drawing',
    difficulty: 'Facile',
    points: 50,
    isCompleted: true,
    color: '#4CAF50',
    icon: '✏️',
  },
  {
    id: '2',
    title: 'Compte les Étoiles',
    description: 'Additionne les étoiles magiques',
    type: 'quiz',
    difficulty: 'Facile',
    points: 75,
    isCompleted: true,
    color: '#FF9800',
    icon: '⭐',
  },
  {
    id: '3',
    title: 'Mémoire des Couleurs',
    description: 'Retiens la séquence des couleurs',
    type: 'memory',
    difficulty: 'Moyen',
    points: 100,
    isCompleted: false,
    color: '#9C27B0',
    icon: '🎨',
  },
  {
    id: '4',
    title: 'Puzzle des Animaux',
    description: 'Reconstitue l\'image de l\'animal',
    type: 'puzzle',
    difficulty: 'Moyen',
    points: 120,
    isCompleted: false,
    color: '#2196F3',
    icon: '🧩',
  },
];

export default function ExercisesScreen() {
  const [totalPoints, setTotalPoints] = useState(125);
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

  const renderExerciseCard = (exercise: Exercise, index: number) => {
    const cardAnim = useSharedValue(0);
    const scaleAnim = useSharedValue(1);

    useEffect(() => {
      cardAnim.value = withTiming(1, { 
        duration: 600,
        delay: index * 100,
      });
    }, []);

    const handlePress = () => {
      scaleAnim.value = withSpring(0.95, { damping: 15 });
      setTimeout(() => {
        scaleAnim.value = withSpring(1, { damping: 15 });
      }, 150);
    };

    const cardAnimatedStyle = useAnimatedStyle(() => {
      return {
        opacity: cardAnim.value,
        transform: [
          {
            translateY: interpolate(cardAnim.value, [0, 1], [30, 0]),
          },
          {
            scale: scaleAnim.value,
          },
        ],
      };
    });

    return (
      <Animated.View key={exercise.id} style={cardAnimatedStyle}>
        <TouchableOpacity
          style={styles.exerciseCard}
          onPress={handlePress}
          activeOpacity={0.9}
        >
          <LinearGradient
            colors={[exercise.color, `${exercise.color}CC`]}
            style={styles.exerciseGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <View style={styles.exerciseHeader}>
              <View style={styles.exerciseIcon}>
                <Text style={styles.iconText}>{exercise.icon}</Text>
              </View>
              <View style={styles.exerciseInfo}>
                <Text style={styles.exerciseTitle}>{exercise.title}</Text>
                <Text style={styles.exerciseDescription}>{exercise.description}</Text>
              </View>
              {exercise.isCompleted && (
                <View style={styles.completedBadge}>
                  <CheckCircle size={20} color="#4CAF50" />
                </View>
              )}
            </View>
            
            <View style={styles.exerciseMeta}>
              <View style={styles.metaItem}>
                <Award size={16} color="#FFFFFF" />
                <Text style={styles.metaText}>{exercise.points} pts</Text>
              </View>
              <View style={styles.metaItem}>
                <Zap size={16} color="#FFFFFF" />
                <Text style={styles.metaText}>{exercise.difficulty}</Text>
              </View>
            </View>

            <View style={styles.exerciseFooter}>
              <Text style={styles.exerciseType}>
                {exercise.type === 'quiz' ? '🧠 Quiz' : 
                 exercise.type === 'drawing' ? '✏️ Dessin' :
                 exercise.type === 'memory' ? '🧩 Mémoire' : '🎯 Puzzle'}
              </Text>
              <TouchableOpacity style={styles.startButton}>
                <Text style={styles.startButtonText}>
                  {exercise.isCompleted ? 'Refaire' : 'Commencer'}
                </Text>
              </TouchableOpacity>
            </View>
          </LinearGradient>
        </TouchableOpacity>
      </Animated.View>
    );
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#FFF3E0', '#E8F5E8']}
        style={styles.headerGradient}
      >
        <View style={styles.header}>
          <Animated.View style={animatedStyle}>
            <Text style={styles.welcomeText}>Cahier Magique 📚</Text>
            <Text style={styles.subtitle}>Découvre des exercices amusants</Text>
          </Animated.View>
          
          <View style={styles.pointsContainer}>
            <LinearGradient
              colors={['#FF9800', '#F57C00']}
              style={styles.pointsGradient}
            >
              <Award size={24} color="#FFFFFF" />
              <Text style={styles.pointsText}>{totalPoints}</Text>
              <Text style={styles.pointsLabel}>Points</Text>
            </LinearGradient>
          </View>
        </View>
      </LinearGradient>

      <ScrollView 
        style={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Mes Exercices</Text>
          <BookOpen size={24} color="#FF9800" />
        </View>

        <View style={styles.exercisesList}>
          {exercises.map((exercise, index) => renderExerciseCard(exercise, index))}
        </View>

        <View style={styles.encouragementCard}>
          <LinearGradient
            colors={['#E8F5E8', '#C8E6C9']}
            style={styles.encouragementGradient}
          >
            <Text style={styles.encouragementIcon}>🌟</Text>
            <Text style={styles.encouragementTitle}>Bravo !</Text>
            <Text style={styles.encouragementText}>
              Tu as terminé 2 exercices. Continue comme ça !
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
    color: '#FF9800',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 18,
    fontFamily: 'Nunito-Regular',
    color: '#666666',
    marginBottom: 30,
  },
  pointsContainer: {
    alignSelf: 'center',
  },
  pointsGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderRadius: 25,
    gap: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },
  pointsText: {
    fontSize: 24,
    fontFamily: 'Nunito-Bold',
    color: '#FFFFFF',
  },
  pointsLabel: {
    fontSize: 14,
    fontFamily: 'Nunito-SemiBold',
    color: '#FFFFFF',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 20,
  },
  sectionTitle: {
    fontSize: 24,
    fontFamily: 'Nunito-Bold',
    color: '#333333',
  },
  exercisesList: {
    gap: 16,
  },
  exerciseCard: {
    borderRadius: 20,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
  },
  exerciseGradient: {
    padding: 20,
    minHeight: 160,
  },
  exerciseHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  exerciseIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  iconText: {
    fontSize: 24,
  },
  exerciseInfo: {
    flex: 1,
  },
  exerciseTitle: {
    fontSize: 18,
    fontFamily: 'Nunito-Bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  exerciseDescription: {
    fontSize: 14,
    fontFamily: 'Nunito-Regular',
    color: 'rgba(255, 255, 255, 0.9)',
    lineHeight: 20,
  },
  completedBadge: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  exerciseMeta: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 16,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  metaText: {
    fontSize: 12,
    fontFamily: 'Nunito-SemiBold',
    color: '#FFFFFF',
  },
  exerciseFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  exerciseType: {
    fontSize: 14,
    fontFamily: 'Nunito-SemiBold',
    color: '#FFFFFF',
  },
  startButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  startButtonText: {
    fontSize: 12,
    fontFamily: 'Nunito-SemiBold',
    color: '#FFFFFF',
  },
  encouragementCard: {
    marginVertical: 24,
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