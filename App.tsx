import React from 'react'
import { StyleSheet, Text, View, ActivityIndicator, SafeAreaView, ScrollView } from 'react-native'
import { StatusBar } from 'expo-status-bar'
import {
  useFonts,
  Manrope_400Regular,
  Manrope_500Medium,
  Manrope_600SemiBold,
  Manrope_700Bold,
} from '@expo-google-fonts/manrope'
import { Outfit_600SemiBold, Outfit_700Bold } from '@expo-google-fonts/outfit'
import { AuthProvider } from './src/contexts/AuthContext'
import { Button } from './src/components/ui/Button'
import { Card } from './src/components/ui/Card'
import { colors, typography, spacing } from './src/utils/theme'
import { Sparkles, Camera, MapPin, CheckCircle2 } from 'lucide-react-native'

export default function App() {
  const [fontsLoaded] = useFonts({
    Manrope_400Regular,
    Manrope_500Medium,
    Manrope_600SemiBold,
    Manrope_700Bold,
    Outfit_600SemiBold,
    Outfit_700Bold,
  })

  if (!fontsLoaded) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.primary[600]} />
      </View>
    )
  }

  return (
    <AuthProvider>
      <SafeAreaView style={styles.container}>
        <StatusBar style="dark" />
        <ScrollView contentContainerStyle={styles.scrollContent}>
          
          {/* Header */}
          <View style={styles.header}>
            <View style={styles.logoBadge}>
              <Sparkles size={16} color={colors.primary[600]} />
            </View>
            <View>
              <Text style={styles.logoText}>
                STEM <Text style={{ color: colors.primary[600] }}>Link</Text>
              </Text>
              <Text style={styles.subLogoText}>Workspace móvil</Text>
            </View>
          </View>

          {/* Hero */}
          <View style={styles.heroSection}>
            <Text style={styles.heroTitle}>Aprende de los mejores desde tu dispositivo</Text>
            <Text style={styles.heroDesc}>
              Conecta con mentores de todo el mundo. La estructura base de la aplicación móvil está lista y configurada con TypeScript.
            </Text>
          </View>

          {/* Feature Card: Sensores */}
          <Card style={styles.featureCard}>
            <Text style={styles.cardLabel}>SENSORES Y APIS LISTOS</Text>
            <Text style={styles.cardTitle}>Globalización & Interacción</Text>
            
            <View style={styles.featureRow}>
              <View style={styles.iconCircle}>
                <Camera size={20} color={colors.accent[600]} />
              </View>
              <View style={styles.featureTextCol}>
                <Text style={styles.featureTitle}>Cámara (`expo-camera`)</Text>
                <Text style={styles.featureDesc}>
                  Configurado para foto de perfil y escaneo rápido de asistencia.
                </Text>
              </View>
            </View>

            <View style={styles.featureRow}>
              <View style={styles.iconCircle}>
                <MapPin size={20} color={colors.accent[600]} />
              </View>
              <View style={styles.featureTextCol}>
                <Text style={styles.featureTitle}>Ubicación GPS (`expo-location`)</Text>
                <Text style={styles.featureDesc}>
                  Detección de ubicación para asignación de zona horaria de mentores.
                </Text>
              </View>
            </View>
          </Card>

          {/* Button Previews */}
          <View style={styles.buttonPreviewSection}>
            <Text style={styles.sectionTitle}>Componentes UI Consistentes</Text>
            
            <Button variant="primary" style={styles.marginBtn}>
              <CheckCircle2 size={16} color={colors.neutral.surface} />
              <Text style={styles.btnText}>Explorar mentores</Text>
            </Button>
            
            <Button variant="accent" style={styles.marginBtn}>
              <Text style={styles.btnText}>Crear cuenta gratis</Text>
            </Button>
            
            <Button variant="secondary" style={styles.marginBtn}>
              <Text style={[styles.btnText, { color: colors.neutral.text }]}>Ingresar</Text>
            </Button>
          </View>

        </ScrollView>
      </SafeAreaView>
    </AuthProvider>
  )
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.neutral.background,
  },
  container: {
    flex: 1,
    backgroundColor: colors.neutral.background,
  },
  scrollContent: {
    padding: spacing.xl,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.xxl,
    gap: spacing.md,
  },
  logoBadge: {
    width: 44,
    height: 44,
    borderRadius: 16,
    backgroundColor: colors.primary[50],
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoText: {
    fontSize: typography.sizes.xl,
    fontFamily: typography.fonts.headingBold,
    color: colors.neutral.text,
  },
  subLogoText: {
    fontSize: typography.sizes.xs,
    fontFamily: typography.fonts.bodyMedium,
    color: colors.neutral.muted,
    textTransform: 'uppercase',
    letterSpacing: 1.2,
  },
  heroSection: {
    marginBottom: spacing.xl,
  },
  heroTitle: {
    fontSize: typography.sizes.xxl,
    fontFamily: typography.fonts.headingBold,
    color: colors.neutral.text,
    lineHeight: 32,
    marginBottom: spacing.sm,
  },
  heroDesc: {
    fontSize: typography.sizes.sm,
    fontFamily: typography.fonts.body,
    color: colors.neutral.muted,
    lineHeight: 22,
  },
  featureCard: {
    marginBottom: spacing.xl,
  },
  cardLabel: {
    fontSize: 10,
    fontFamily: typography.fonts.bodyBold,
    color: colors.primary[600],
    letterSpacing: 1.5,
    marginBottom: spacing.xs,
  },
  cardTitle: {
    fontSize: typography.sizes.lg,
    fontFamily: typography.fonts.headingBold,
    color: colors.neutral.text,
    marginBottom: spacing.lg,
  },
  featureRow: {
    flexDirection: 'row',
    marginBottom: spacing.md,
    gap: spacing.md,
  },
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: colors.accent[50],
    justifyContent: 'center',
    alignItems: 'center',
  },
  featureTextCol: {
    flex: 1,
  },
  featureTitle: {
    fontSize: typography.sizes.sm,
    fontFamily: typography.fonts.bodySemibold,
    color: colors.neutral.text,
  },
  featureDesc: {
    fontSize: typography.sizes.xs,
    fontFamily: typography.fonts.body,
    color: colors.neutral.muted,
    lineHeight: 16,
    marginTop: 2,
  },
  buttonPreviewSection: {
    marginTop: spacing.sm,
  },
  sectionTitle: {
    fontSize: typography.sizes.base,
    fontFamily: typography.fonts.headingBold,
    color: colors.neutral.text,
    marginBottom: spacing.md,
  },
  marginBtn: {
    marginBottom: spacing.md,
  },
  btnText: {
    color: colors.neutral.surface,
    fontFamily: typography.fonts.bodySemibold,
  },
})
