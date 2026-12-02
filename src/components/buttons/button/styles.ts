import { StyleSheet } from 'react-native';
import { colors } from '../../../theme/colors';

export const ButtonStyles = StyleSheet.create({
    button: {
        width: '100%',
        backgroundColor: colors.primary,
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 12,
        paddingHorizontal: 32,
        borderRadius: 90,
        elevation: 3,
        marginTop: 16,
    },
    text: {
        fontSize: 16,
        fontFamily: 'Inter_700Bold',
        letterSpacing: 0.25,
        color: 'white',
    },
});
