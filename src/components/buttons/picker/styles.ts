import { StyleSheet } from 'react-native';
import { colors } from '../../../theme/colors';

export const PickerStyles = StyleSheet.create({
    picker: {
        backgroundColor: colors.surface,
        marginBottom: 6,
        paddingHorizontal: 16,
        borderWidth: 2,
        borderRadius: 8,
        borderColor: colors.primary,
        minHeight: 30,
    },
    font: {
        fontSize: 11,
        fontFamily: 'Inter_700Bold',
        color: colors.text,
    },
    container: {
        backgroundColor: colors.surface,
        borderWidth: 2,
        borderRadius: 8,
        borderColor: colors.primary,
        paddingHorizontal: 16,
        minHeight: 40,
    },
    button: {
        backgroundColor: colors.primary,
        borderRadius: 8,
        paddingHorizontal: 16,
        paddingVertical: 8,
    },
    buttonText: {
        color: colors.surface,
        fontFamily: 'Inter_700Bold',
        textAlign: 'center',
    },
});
