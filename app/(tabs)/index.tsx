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
import { Play, Star, Clock, Globe } from 'lucide-react-native';

const { width, height } = Dimensions.get('window');

interface Course {
  id: string;
  title: string;
  description: string;
  duration: string;
  difficulty: 'Facile' | 'Moyen' | 'Difficile';
  progress: number;
  color: string;
  icon: string;
  isCompleted: boolean;
}

const courses: Course[] = [
  {
    id: '1',
    title: 'Français - Les Lettres',
    description: 'Apprendre l\'alphabet avec des animations magiques',
    duration: '15 min',
    difficulty: 'Facile',
    progress: 75,
    color: '#4CAF50',
    icon: '🔤',
    isCompleted: false,
  },
  {
    id: '2',
    title: 'Mathématiques - Compter',
    description: 'Les nombres de 1 à 10 avec des objets 3D',
    duration: '20 min',
    difficulty: 'Facile',
    progress: 45,
    color: '#2196F3',
    icon: '🔢',
    isCompleted: false,
  },
  {
    id: '3',
    title: 'Sciences - La Nature',
    description: 'Découvrir les animaux et les plantes',
    duration: '25 min',
    difficulty: 'Moyen',
    progress: 100,
    color: '#FF9800',
    icon: '🌱',
    isCompleted: true,
  },
  {
    id: '4',
    title: 'Histoire - Mon Pays',
    description: 'Connaître l\'histoire de ma région',
    duration: '18 min',
    difficulty: 'Moyen',
    progress: 20,
    color: '#9C27B0',
    icon: '🏛️',
    isCompleted: false,
  },
];

export default function CoursesScreen() {
  const [selectedCourse, setSelectedCourse] = useState<string | null>(null);
  const fadeAnim = useSharedValue(0);
  const slideAnim = useSharedValue(50);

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

  const renderCourseCard = (course: Course, index: number) => {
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
      setSelectedCourse(course.id);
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
      <Animated.View key={course.id} style={cardAnimatedStyle}>
        <TouchableOpacity
          style={styles.courseCard}
          onPress={handlePress}
          activeOpacity={0.9}
        >
          <LinearGradient
            colors={[course.color, `${course.color}CC`]}
            style={styles.courseGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <View style={styles.courseHeader}>
              <View style={styles.courseIcon}>
                <Text style={styles.iconText}>{course.icon}</Text>
              </View>
              <View style={styles.courseInfo}>
                <Text style={styles.courseTitle}>{course.title}</Text>
                <Text style={styles.courseDescription}>{course.description}</Text>
              </View>
            </View>
            
            <View style={styles.courseMeta}>
              <View style={styles.metaItem}>
                <Clock size={16} color="#FFFFFF" />
                <Text style={styles.metaText}>{course.duration}</Text>
              </View>
              <View style={styles.metaItem}>
                <Star size={16} color="#FFFFFF" />
                <Text style={styles.metaText}>{course.difficulty}</Text>
              </View>
            </View>

            <View style={styles.progressContainer}>
              <View style={styles.progressBar}>
                <View 
                  style={[
                    styles.progressFill,
                    { width: `${course.progress}%` }
                  ]}
                />
              </View>
              <Text style={styles.progressText}>{course.progress}%</Text>
            </View>

            <TouchableOpacity style={styles.playButton}>
              <Play size={20} color="#FFFFFF" fill="#FFFFFF" />
            </TouchableOpacity>
          </LinearGradient>
        </TouchableOpacity>
      </Animated.View>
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
            <Text style={styles.welcomeText}>Bonjour ! 👋</Text>
            <Text style={styles.subtitle}>Prêt pour de nouvelles aventures ?</Text>
          </Animated.View>
          <View style={styles.statsContainer}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>12</Text>
              <Text style={styles.statLabel}>Leçons</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>3</Text>
              <Text style={styles.statLabel}>Terminées</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>85%</Text>
              <Text style={styles.statLabel}>Progrès</Text>
            </View>
          </View>
        </View>
      </LinearGradient>

      <ScrollView 
        style={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Mes Cours</Text>
          <TouchableOpacity>
            <Globe size={24} color="#1976D2" />
          </TouchableOpacity>
        </View>

        <View style={styles.coursesList}>
          {courses.map((course, index) => renderCourseCard(course, index))}
        </View>

        <View style={styles.offlineIndicator}>
          <Text style={styles.offlineText}>📴 Mode hors ligne activé</Text>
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
    color: '#1976D2',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 18,
    fontFamily: 'Nunito-Regular',
    color: '#666666',
    marginBottom: 30,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontFamily: 'Nunito-Bold',
    color: '#1976D2',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 14,
    fontFamily: 'Nunito-Regular',
    color: '#666666',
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
  coursesList: {
    gap: 16,
  },
  courseCard: {
    borderRadius: 20,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
  },
  courseGradient: {
    padding: 20,
    minHeight: 160,
  },
  courseHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  courseIcon: {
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
  courseInfo: {
    flex: 1,
  },
  courseTitle: {
    fontSize: 18,
    fontFamily: 'Nunito-Bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  courseDescription: {
    fontSize: 14,
    fontFamily: 'Nunito-Regular',
    color: 'rgba(255, 255, 255, 0.9)',
    lineHeight: 20,
  },
  courseMeta: {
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
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  progressBar: {
    flex: 1,
    height: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: 3,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 3,
  },
  progressText: {
    fontSize: 12,
    fontFamily: 'Nunito-SemiBold',
    color: '#FFFFFF',
  },
  playButton: {
    position: 'absolute',
    top: 20,
    right: 20,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  offlineIndicator: {
    backgroundColor: '#E8F5E8',
    padding: 16,
    borderRadius: 12,
    marginVertical: 20,
    alignItems: 'center',
  },
  offlineText: {
    fontSize: 14,
    fontFamily: 'Nunito-SemiBold',
    color: '#4CAF50',
  },
});