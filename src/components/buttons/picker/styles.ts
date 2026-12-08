import { StyleSheet } from 'react-native';
import { colors } from '../../../theme/colors';
import { fontSizes, radii, spacing } from '../../../theme/tokens';

export const PickerStyles = StyleSheet.create({
    picker: {
        backgroundColor: colors.surface,
        marginBottom: spacing.xs,
        paddingHorizontal: spacing.sm,
        height: 48,
        minHeight: 48,
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: radii.md,
    },
    font: {
        fontSize: fontSizes.bodyLarge,
        fontFamily: 'Inter_700Bold',
        color: colors.text,
    },
    placeholder: {
        color: colors.textSecondary,
    },
    dropdown: {
        backgroundColor: colors.surface,
        borderColor: colors.border,
        borderWidth: 1,
        borderRadius: radii.md,
    },
    container: {
        backgroundColor: colors.surface,
        borderWidth: 2,
        borderRadius: radii.md,
        borderColor: colors.primary,
        paddingHorizontal: spacing.sm,
        minHeight: 48,
    },
    button: {
        backgroundColor: colors.primary,
        borderRadius: radii.md,
        paddingHorizontal: spacing.sm,
        paddingVertical: spacing.xs,
    },
    buttonText: {
        color: colors.surface,
        fontFamily: 'Inter_700Bold',
        textAlign: 'center',
    },
});
