import { StyleSheet } from 'react-native';
import { colors } from '../../theme/colors';

export const ContainerStyles = StyleSheet.create({
    container: {
        flex: 1,
        width: '100%',
        padding: '2.5%',
        borderTopLeftRadius: 18,
        borderTopRightRadius: 18,
        borderWidth: 1,
        borderColor: colors.border,
        backgroundColor: colors.surface,
    },
    title: {
        fontSize: 18,
        fontFamily: 'Inter_700Bold',
        color: colors.primary,
        marginBottom: '2.5%',
    },
});
