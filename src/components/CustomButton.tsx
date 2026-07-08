import React from 'react';
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableOpacityProps,
  ViewStyle,
} from 'react-native';
import { useTheme } from '../context/ThemeContext';

type ButtonVariant = 'primary' | 'danger' | 'success' | 'secondary' | 'outline';

interface CustomButtonProps extends TouchableOpacityProps {
  title: string;
  variant?: ButtonVariant;
  loading?: boolean;
}

const CustomButton: React.FC<CustomButtonProps> = ({
  title,
  variant = 'primary',
  loading = false,
  style,
  disabled,
  ...rest
}) => {
  const { colors } = useTheme();

  const variantBackgrounds: Record<ButtonVariant, string> = {
    primary: colors.primary,
    danger: colors.danger,
    success: colors.success,
    secondary: colors.surfaceAlt,
    outline: 'transparent',
  };

  const variantTextColors: Record<ButtonVariant, string> = {
    primary: '#FFFFFF',
    danger: '#FFFFFF',
    success: '#FFFFFF',
    secondary: colors.textPrimary,
    outline: colors.primary,
  };

  return (
    <TouchableOpacity
      style={[
        styles.button,
        {
          backgroundColor: variantBackgrounds[variant],
          borderWidth: variant === 'outline' ? 1 : 0,
          borderColor: colors.primary,
          opacity: disabled ? 0.6 : 1,
        },
        style as ViewStyle,
      ]}
      activeOpacity={0.8}
      disabled={disabled || loading}
      {...rest}
    >
      {loading ? (
        <ActivityIndicator color={variantTextColors[variant]} />
      ) : (
        <Text style={[styles.text, { color: variantTextColors[variant] }]}>
          {title}
        </Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontSize: 15,
    fontWeight: '600',
  },
});

export default CustomButton;