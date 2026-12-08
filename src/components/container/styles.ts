import { StyleSheet } from 'react-native';
import { colors } from '../../theme/colors';
import { fontSizes, radii, spacing } from '../../theme/tokens';

export const ContainerStyles = StyleSheet.create({
    container: {
        width: '100%',
        padding: spacing.md,
        borderRadius: radii.lg,
        borderWidth: 1,
        borderColor: colors.border,
        backgroundColor: colors.surface,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: spacing.sm,
    },
    title: {
        fontSize: fontSizes.title,
        fontFamily: 'Inter_700Bold',
        color: colors.primary,
    },
    content: {
        paddingTop: spacing.sm,
        paddingBottom: spacing.sm,
        gap: spacing.xs,
    },
});
