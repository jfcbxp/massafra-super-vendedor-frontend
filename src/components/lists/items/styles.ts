import { StyleSheet } from 'react-native';
import { colors } from '../../../theme/colors';
import { fontSizes, radii, spacing } from '../../../theme/tokens';

export const ItemsStyles = StyleSheet.create({
    container: {
        backgroundColor: colors.surface,
        borderRadius: radii.md,
        borderWidth: 1,
        borderColor: colors.border,
        padding: spacing.sm,
    },
    top: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: spacing.xs,
        justifyContent: 'space-between',
    },
    bottom: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: '100%',
        gap: spacing.sm,
    },
    details: {
        flex: 1,
        minWidth: 0,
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
    box: {
        paddingVertical: spacing.xs,
        paddingHorizontal: spacing.xs,
        borderRadius: radii.sm,
    },
});
