import { StyleSheet } from 'react-native';
import { colors } from '../../../theme/colors';
import { fontSizes, radii, spacing } from '../../../theme/tokens';

export const NavigationButtonStyles = StyleSheet.create({
    container: {
        flex: 1,
        minHeight: 112,
        borderRadius: radii.md,
        borderWidth: 1,
        borderColor: colors.border,
        backgroundColor: colors.surface,
        alignItems: 'stretch',
    },
    area: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        gap: spacing.xs,
        padding: spacing.sm,
    },
    text: {
        fontSize: fontSizes.body,
        fontFamily: 'Inter_700Bold',
        color: colors.primary,
        textAlign: 'center',
    },
});
