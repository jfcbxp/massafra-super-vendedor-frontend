import { StyleSheet } from 'react-native';
import { colors } from '../../../theme/colors';

export const CommandLinkStyles = StyleSheet.create({
    text: {
        width: '100%',
        height: 40,
        fontSize: 16,
        fontFamily: 'Inter_700Bold',
        letterSpacing: 0.25,
        color: colors.primary,
        textAlign: 'center',
        marginBottom: 40,
    },
});
