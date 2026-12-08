import { StyleSheet } from 'react-native';
import { colors } from '../../../theme/colors';
import { fontSizes, radii, spacing } from '../../../theme/tokens';

export const ButtonStyles = StyleSheet.create({
    button: {
        width: '100%',
        minHeight: 48,
        backgroundColor: colors.primary,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: spacing.md,
        borderRadius: radii.md,
        elevation: 1,
        marginTop: spacing.sm,
    },
    text: {
        fontSize: fontSizes.bodyLarge,
        fontFamily: 'Inter_700Bold',
        color: colors.surface,
    },
});
