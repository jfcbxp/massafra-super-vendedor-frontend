import { StyleSheet } from 'react-native';
import { colors } from '../../../theme/colors';
import { fontSizes, radii, spacing } from '../../../theme/tokens';

export const HomeHeaderStyles = StyleSheet.create({
    container: {
        minHeight: 96,
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.md,
        paddingHorizontal: spacing.md,
        paddingVertical: spacing.sm,
        borderBottomLeftRadius: radii.lg,
        borderBottomRightRadius: radii.lg,
        backgroundColor: colors.surface,
    },
    portrait: {
        width: 48,
        height: 48,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: radii.pill,
        borderWidth: 1,
        borderColor: colors.border,
        backgroundColor: colors.surfaceMuted,
    },
    titles: {
        flex: 1,
        justifyContent: 'center',
        gap: spacing.xs,
    },
    logout: {
        width: 48,
        height: 48,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: radii.pill,
        backgroundColor: colors.primarySoft,
    },
    title: {
        fontSize: fontSizes.title,
        fontFamily: 'Inter_700Bold',
        color: colors.text,
    },
    subTitle: {
        fontSize: fontSizes.caption,
        fontFamily: 'Inter_400Regular',
        color: colors.textSecondary,
    },
    logo: {
        width: 40,
        height: 40,
        borderRadius: radii.pill,
    },
});
