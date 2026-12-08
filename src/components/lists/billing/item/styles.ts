import { StyleSheet } from 'react-native';
import { colors } from '../../../../theme/colors';
import { fontSizes, radii, spacing } from '../../../../theme/tokens';

export const BillingItemStyles = StyleSheet.create({
    container: {
        width: '100%',
        backgroundColor: colors.surface,
        borderRadius: radii.md,
        borderWidth: 1,
        borderColor: colors.border,
        padding: spacing.sm,
    },
    top: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: spacing.sm,
    },
    details: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: spacing.sm,
    },
    code: {
        fontSize: fontSizes.body,
        fontFamily: 'Inter_500Medium',
        color: colors.text,
    },
    costumer: {
        fontSize: fontSizes.caption,
        fontFamily: 'Inter_500Medium',
        color: colors.textSecondary,
    },
    costumerName: {
        flex: 1,
        minWidth: 0,
        fontSize: fontSizes.caption,
        fontFamily: 'Inter_500Medium',
        color: colors.textSecondary,
    },
    amounts: {
        alignItems: 'flex-end',
        flexShrink: 0,
    },
    box: {
        paddingVertical: spacing.xs,
        paddingHorizontal: spacing.xs,
        borderRadius: radii.sm,
    },
});
