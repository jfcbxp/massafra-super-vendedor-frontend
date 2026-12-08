import { StyleSheet } from 'react-native';
import { colors } from '../../theme/colors';
import { fontSizes, lineHeights, radii, spacing } from '../../theme/tokens';

export const SignInStyles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        padding: spacing.md,
        backgroundColor: colors.background,
    },
    content: {
        width: '100%',
        maxWidth: 440,
        alignSelf: 'center',
    },
    brand: {
        alignItems: 'center',
        gap: spacing.xs,
        marginBottom: spacing.md,
    },
    logoWrap: {
        width: 80,
        height: 80,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: spacing.xs,
        borderRadius: radii.lg,
        backgroundColor: colors.surface,
        borderWidth: 1,
        borderColor: colors.border,
    },
    logo: {
        width: 56,
        height: 56,
        borderRadius: radii.pill,
    },
    title: {
        fontSize: fontSizes.heading,
        lineHeight: lineHeights.heading,
        fontFamily: 'Inter_700Bold',
        color: colors.text,
        textAlign: 'center',
    },
    subtitle: {
        fontSize: fontSizes.body,
        lineHeight: lineHeights.body,
        fontFamily: 'Inter_400Regular',
        color: colors.textSecondary,
        textAlign: 'center',
    },
    formCard: {
        width: '100%',
        padding: spacing.md,
        borderRadius: radii.lg,
        borderWidth: 1,
        borderColor: colors.border,
        backgroundColor: colors.surface,
        shadowColor: colors.primaryDark,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.06,
        shadowRadius: 16,
        elevation: 2,
    },
    label: {
        fontSize: fontSizes.body,
        fontFamily: 'Inter_600SemiBold',
        color: colors.text,
        marginBottom: spacing.xs,
    },
    support: {
        fontSize: fontSizes.caption,
        lineHeight: lineHeights.body,
        fontFamily: 'Inter_400Regular',
        color: colors.textSecondary,
        textAlign: 'center',
        marginTop: spacing.md,
    },
});
