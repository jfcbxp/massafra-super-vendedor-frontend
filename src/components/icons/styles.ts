import { StyleSheet } from 'react-native';
import { colors } from '../../theme/colors';
import { radii, spacing } from '../../theme/tokens';

export const IconsStyles = StyleSheet.create({
    icons: {
        flexDirection: 'row',
        position: 'relative',
        right: 0,
        gap: spacing.lg,
    },
    icon: {
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.primary,
        padding: spacing.xs,
        borderRadius: radii.sm,
        zIndex: 99,
    },
});
