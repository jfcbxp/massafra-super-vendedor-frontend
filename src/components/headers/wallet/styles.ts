import { StyleSheet } from 'react-native';
import { colors } from '../../../theme/colors';
import { contentWidth, fontSizes, lineHeights, radii, spacing } from '../../../theme/tokens';

export const WalletHeaderStyles = StyleSheet.create({
    container: {
        flex: 1,
        width: '100%',
        maxWidth: contentWidth,
        justifyContent: 'center',
        gap: spacing.sm,
        padding: spacing.sm,
    },
    head: {
        minHeight: 48,
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.sm,
    },
    backButton: {
        width: 48,
        height: 48,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: radii.pill,
        backgroundColor: 'rgba(255,255,255,0.12)',
    },
    titleGroup: {
        flex: 1,
        gap: spacing.xs,
    },
    title: {
        fontSize: fontSizes.heading,
        lineHeight: lineHeights.heading,
        fontFamily: 'Inter_700Bold',
        color: colors.surface,
    },
    subtitle: {
        fontSize: fontSizes.caption,
        fontFamily: 'Inter_400Regular',
        color: 'rgba(255,255,255,0.78)',
    },
    statsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: spacing.xs,
    },
    statCard: {
        flexGrow: 1,
        flexBasis: '45%',
        minHeight: 64,
        justifyContent: 'center',
        gap: spacing.xs,
        padding: spacing.xs,
        borderRadius: radii.md,
        backgroundColor: 'rgba(255,255,255,0.12)',
    },
    statValue: {
        fontSize: fontSizes.title,
        fontFamily: 'Inter_700Bold',
        color: colors.surface,
    },
    statLabel: {
        fontSize: fontSizes.caption,
        lineHeight: lineHeights.body,
        fontFamily: 'Inter_400Regular',
        color: 'rgba(255,255,255,0.82)',
    },
});
