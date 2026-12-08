import { StyleSheet } from 'react-native';
import { colors } from '../../../theme/colors';
import { radii, spacing } from '../../../theme/tokens';

export const FloatingButtonStyles = StyleSheet.create({
    button: {
        position: 'absolute',
        top: spacing.sm,
        right: spacing.sm,
        borderRadius: radii.pill,
        backgroundColor: colors.surface,
    },
});
