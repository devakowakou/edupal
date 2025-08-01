import { Link, Stack } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Chrome as Home } from 'lucide-react-native';

export default function NotFoundScreen() {
  return (
    <>
      <Stack.Screen options={{ title: 'Oops!' }} />
      <LinearGradient
        colors={['#E3F2FD', '#F3E5F5']}
        style={styles.container}
      >
        <View style={styles.content}>
          <Text style={styles.emoji}>🤔</Text>
          <Text style={styles.title}>Page non trouvée</Text>
          <Text style={styles.text}>
            Cette page n'existe pas encore dans ton aventure EduPal !
          </Text>
          <Link href="/" style={styles.link}>
            <View style={styles.linkContent}>
              <Home size={20} color="#1976D2" />
              <Text style={styles.linkText}>Retour à l'accueil</Text>
            </View>
          </Link>
        </View>
      </LinearGradient>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  emoji: {
    fontSize: 64,
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontFamily: 'Nunito-Bold',
    color: '#1976D2',
    marginBottom: 12,
  },
  text: {
    fontSize: 16,
    fontFamily: 'Nunito-Regular',
    color: '#666666',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 32,
  },
  link: {
    backgroundColor: '#FFFFFF',
    borderRadius: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  linkContent: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 12,
    gap: 8,
  },
  linkText: {
    fontSize: 16,
    fontFamily: 'Nunito-SemiBold',
    color: '#1976D2',
  },
});