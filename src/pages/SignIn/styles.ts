import { Dimensions, StyleSheet } from 'react-native';
import { colors } from '../../theme/colors';

export const SignInStyles = StyleSheet.create({
    container: {
        flex: 1,
        maxHeight: Dimensions.get('window').height,
        backgroundColor: colors.background,
        justifyContent: 'center',
        paddingHorizontal: '10%',
    },
    title: {
        fontSize: 28,
        fontFamily: 'Inter_700Bold',
        width: 300,
        color: colors.primary,
    },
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
    label: {
        fontSize: 13,
        fontFamily: 'Inter_700Bold',
        color: colors.primary,
        marginBottom: 6,
    },
});
