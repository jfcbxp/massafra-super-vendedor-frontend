import { StyleSheet } from 'react-native';
import { colors } from '../../../theme/colors';

export const PickerStyles = StyleSheet.create({
    picker: {
        backgroundColor: colors.surface,
        marginBottom: 6,
        paddingHorizontal: 16,
        height: 40,
        minHeight: 40,
        borderWidth: 0,
        borderRadius: 18,
    },
    font: {
        fontSize: 16,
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
        borderRadius: 12,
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
