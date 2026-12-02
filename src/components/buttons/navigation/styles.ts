import { StyleSheet } from 'react-native';
import { colors } from '../../../theme/colors';

export const NavigationButtonStyles = StyleSheet.create({
    container: {
        width: 100,
        height: 100,
        borderRadius: 18,
        borderWidth: 1,
        borderColor: colors.border,
        backgroundColor: colors.surface,
        alignItems: 'center',
    },
    area: {
        flex: 1,
        flexDirection: 'column',
        justifyContent: 'space-around',
        paddingVertical: 14,
    },
    text: {
        fontSize: 10.54,
        fontFamily: 'Inter_700Bold',
        color: colors.primary,
        textAlign: 'center',
        textAlignVertical: 'center',
    },
});
