import { StyleSheet } from 'react-native';
import { colors } from '../../theme/colors';
import { contentWidth, fontSizes, radii, spacing } from '../../theme/tokens';

export const BillingStyles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    top: {
        flex: 0.65,
        backgroundColor: colors.primary,
        paddingHorizontal: spacing.md,
        alignItems: 'center',
        justifyContent: 'flex-end',
        paddingBottom: spacing.sm,
        borderBottomLeftRadius: radii.lg,
        borderBottomRightRadius: radii.lg,
    },
    bottom: {
        flex: 1.35,
        minHeight: 0,
        paddingHorizontal: spacing.md,
        paddingTop: spacing.sm,
        alignItems: 'center',
        justifyContent: 'flex-start',
    },
    overview: {
        minHeight: 96,
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.sm,
        padding: spacing.sm,
        backgroundColor: colors.surface,
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: radii.md,
        marginBottom: spacing.xs,
        maxWidth: contentWidth,
        width: '100%',
    },
    overviewIconColumn: {
        width: 48,
        alignItems: 'center',
    },
    overviewIcon: {
        width: 48,
        height: 48,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: radii.pill,
        backgroundColor: colors.accentLight,
    },
    overviewContent: {
        flex: 1,
        gap: spacing.xs,
    },
    overview_box: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    list: {
        flex: 1,
        minHeight: 0,
        marginTop: spacing.xs,
        maxWidth: contentWidth,
        width: '100%',
    },
    overview_1: {
        fontSize: fontSizes.caption,
        fontFamily: 'Inter_500Medium',
        color: colors.textSecondary,
    },
    overview_2: {
        fontSize: fontSizes.heading,
        fontFamily: 'Inter_700Bold',
        color: colors.primary,
    },
    listContent: {
        gap: spacing.xs,
        paddingBottom: spacing.md,
    },
});
