import { StyleSheet } from 'react-native';
import { colors } from '../../../theme/colors';
import { fontSizes, spacing } from '../../../theme/tokens';

export const CommandLinkStyles = StyleSheet.create({
    text: {
        width: '100%',
        minHeight: 48,
        fontSize: fontSizes.bodyLarge,
        fontFamily: 'Inter_700Bold',
        color: colors.primary,
        textAlign: 'center',
        marginBottom: spacing.xl,
    },
});
