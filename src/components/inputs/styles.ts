import { StyleSheet } from 'react-native';
import { colors } from '../../theme/colors';
import { fontSizes, radii, spacing } from '../../theme/tokens';

export const InputStyles = StyleSheet.create({
    input: {
        width: '100%',
        minHeight: 48,
        backgroundColor: colors.surface,
        color: colors.text,
        fontSize: fontSizes.bodyLarge,
        fontFamily: 'Inter_400Regular',
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: radii.md,
        paddingHorizontal: spacing.sm,
        marginBottom: spacing.sm,
    },
});
