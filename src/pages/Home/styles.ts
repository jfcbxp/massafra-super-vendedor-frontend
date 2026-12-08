import { StyleSheet } from 'react-native';
import { colors } from '../../theme/colors';
import { contentWidth, fontSizes, lineHeights, radii, spacing } from '../../theme/tokens';

export const HomeStyles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    body: {
        flex: 1,
        minHeight: 0,
    },
    bodyContent: {
        flexGrow: 1,
        paddingHorizontal: spacing.md,
        alignItems: 'center',
        justifyContent: 'flex-start',
        paddingBottom: spacing.md,
    },
    navigator: {
        gap: spacing.md,
        paddingVertical: spacing.md,
        maxWidth: contentWidth,
        width: '100%',
    },
    quoteAction: {
        minHeight: 112,
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.md,
        padding: spacing.md,
        borderRadius: radii.lg,
        backgroundColor: colors.primary,
        shadowColor: colors.primaryDark,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.16,
        shadowRadius: 12,
        elevation: 3,
    },
    quoteActionIcon: {
        width: 48,
        height: 48,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: radii.md,
        backgroundColor: 'rgba(255,255,255,0.14)',
    },
    quoteActionCopy: {
        flex: 1,
        gap: spacing.xs,
    },
    quoteActionTitle: {
        fontFamily: 'Inter_700Bold',
        fontSize: fontSizes.title,
        lineHeight: lineHeights.title,
        color: colors.surface,
    },
    quoteActionSubtitle: {
        fontFamily: 'Inter_400Regular',
        fontSize: fontSizes.body,
        lineHeight: lineHeights.body,
        color: 'rgba(255,255,255,0.82)',
    },
    quickActions: {
        flexDirection: 'row',
        gap: spacing.md,
        width: '100%',
    },
    bottom: {
        maxWidth: contentWidth,
        width: '100%',
        marginBottom: spacing.md,
    },
    title: {
        fontSize: fontSizes.caption,
        fontFamily: 'Inter_700Bold',
        color: colors.primary,
        alignSelf: 'flex-end',
    },
    subtitle: {
        fontSize: fontSizes.body,
        lineHeight: lineHeights.body,
        fontFamily: 'Inter_400Regular',
        textAlign: 'center',
        color: colors.textSecondary,
    },
    metric: {
        fontSize: fontSizes.body,
        fontFamily: 'Inter_500Medium',
        color: colors.textSecondary,
        lineHeight: lineHeights.body,
    },
    divider: {
        height: 1,
        backgroundColor: colors.border,
        marginVertical: spacing.xs,
    },
});
