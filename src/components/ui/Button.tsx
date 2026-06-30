import React from 'react'
import { Pressable, Text, ActivityIndicator, StyleSheet, ViewStyle, TextStyle } from 'react-native'
import { colors, typography, spacing } from '../../utils/theme'

interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost' | 'accent' | 'outline'
  loading?: boolean
  disabled?: boolean
  children: React.ReactNode
  onPress?: () => void
  style?: ViewStyle
  textStyle?: TextStyle
}

export function Button({
  variant = 'primary',
  loading = false,
  disabled = false,
  children,
  onPress,
  style,
  textStyle,
}: ButtonProps) {
  const isPressedStyle = (pressed: boolean): ViewStyle => {
    if (disabled || loading) return {}
    return pressed ? { transform: [{ scale: 0.98 }] } : { transform: [{ scale: 1 }] }
  }

  const getVariantStyle = (): ViewStyle => {
    switch (variant) {
      case 'primary':
        return styles.primary
      case 'secondary':
        return styles.secondary
      case 'accent':
        return styles.accent
      case 'danger':
        return styles.danger
      case 'outline':
        return styles.outline
      case 'ghost':
        return styles.ghost
      default:
        return styles.primary
    }
  }

  const getTextStyle = (): TextStyle => {
    switch (variant) {
      case 'secondary':
      case 'ghost':
        return styles.textDark
      case 'outline':
        return styles.textOutline
      default:
        return styles.textLight
    }
  }

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      style={({ pressed }) => [
        styles.button,
        getVariantStyle(),
        isPressedStyle(pressed),
        disabled && styles.disabled,
        style,
      ]}
    >
      {loading && (
        <ActivityIndicator
          size="small"
          color={variant === 'secondary' || variant === 'ghost' ? colors.primary[600] : colors.neutral.surface}
          style={styles.loader}
        />
      )}
      {typeof children === 'string' ? (
        <Text style={[styles.text, getTextStyle(), textStyle]}>{children}</Text>
      ) : (
        children
      )}
    </Pressable>
  )
}

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 16,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
    minHeight: 48,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  primary: {
    backgroundColor: colors.primary[600],
    borderColor: colors.primary[600],
    // Sombras similares a la web
    shadowColor: colors.primary[600],
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.18,
    shadowRadius: 16,
    elevation: 4,
  },
  secondary: {
    backgroundColor: colors.neutral.surface,
    borderColor: colors.neutral.border,
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.03,
    shadowRadius: 2,
    elevation: 1,
  },
  accent: {
    backgroundColor: colors.accent[600],
    borderColor: colors.accent[600],
    shadowColor: colors.accent[600],
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.18,
    shadowRadius: 16,
    elevation: 4,
  },
  danger: {
    backgroundColor: colors.danger,
    borderColor: colors.danger,
  },
  outline: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  ghost: {
    backgroundColor: 'transparent',
    borderColor: 'transparent',
  },
  text: {
    fontSize: typography.sizes.sm,
    fontFamily: typography.fonts.bodySemibold,
    textAlign: 'center',
  },
  textLight: {
    color: colors.neutral.surface,
  },
  textDark: {
    color: colors.neutral.text,
  },
  textOutline: {
    color: colors.neutral.surface,
  },
  disabled: {
    opacity: 0.5,
  },
  loader: {
    marginRight: spacing.sm,
  },
})
