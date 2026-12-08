import { StyleSheet } from 'react-native';
import { colors } from '../../../theme/colors';
import { contentWidth, fontSizes, lineHeights, radii, spacing } from '../../../theme/tokens';

export const DialogStyles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        padding: spacing.md,
        backgroundColor: 'rgba(47, 41, 39, 0.56)',
    },
    field: {
        width: '100%',
        maxWidth: contentWidth,
        alignSelf: 'center',
        backgroundColor: colors.surface,
        borderRadius: radii.lg,
        borderWidth: 1,
        borderColor: colors.border,
        padding: spacing.md,
    },
    title: {
        marginBottom: spacing.xs,
        fontSize: fontSizes.heading,
        lineHeight: lineHeights.heading,
        fontFamily: 'Inter_700Bold',
        color: colors.text,
    },
    content: {
        marginBottom: spacing.xs,
        fontSize: fontSizes.bodyLarge,
        lineHeight: lineHeights.body,
        fontFamily: 'Inter_400Regular',
        color: colors.textSecondary,
    },
});
