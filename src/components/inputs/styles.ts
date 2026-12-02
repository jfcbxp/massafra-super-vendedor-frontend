import { StyleSheet } from 'react-native';
import { colors } from '../../theme/colors';

export const InputStyles = StyleSheet.create({
    input: {
        width: '100%',
        height: 40,
        backgroundColor: colors.surface,
        color: colors.text,
        fontSize: 16,
        fontFamily: 'Inter_700Bold',
        borderRadius: 18,
        paddingHorizontal: 16,
        marginBottom: 16,
    },
});
