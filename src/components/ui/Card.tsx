import React from 'react'
import { Pressable, View, StyleSheet, ViewStyle } from 'react-native'
import { colors, themeStyles, spacing } from '../../utils/theme'

interface CardProps {
  children: React.ReactNode
  style?: ViewStyle
  onPress?: () => void
}

export function Card({ children, style, onPress }: CardProps) {
  if (onPress) {
    return (
      <Pressable
        onPress={onPress}
        style={({ pressed }) => [
          styles.card,
          themeStyles.shadowMd,
          pressed ? styles.pressed : null,
          style,
        ]}
      >
        {children}
      </Pressable>
    )
  }

  return (
    <View style={[styles.card, themeStyles.shadowSm, style]}>
      {children}
    </View>
  )
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.neutral.surface,
    borderWidth: 1,
    borderColor: colors.neutral.border,
    borderRadius: 24,
    padding: spacing.lg,
  },
  pressed: {
    transform: [{ translateY: 1 }, { scale: 0.99 }],
    borderColor: colors.primary[200],
    backgroundColor: colors.neutral.surfaceAlt,
  },
})
