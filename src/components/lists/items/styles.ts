import { StyleSheet } from 'react-native';
import { colors } from '../../../theme/colors';

export const ItemsStyles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.surface,
        borderRadius: 8,
        marginVertical: '2.5%',
        padding: '2.5%',
    },
    top: {
        flexDirection: 'row',
        marginBottom: '2.5%',
        justifyContent: 'space-between',
    },
    bottom: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    code: {
        fontSize: 12,
        fontFamily: 'Inter_500Medium',
        color: colors.text,
    },
    costumer: {
        fontSize: 10,
        fontFamily: 'Inter_500Medium',
        color: colors.textSecondary,
    },
    box: {
        paddingVertical: 2,
        paddingHorizontal: 6,
        marginHorizontal: 4,
        borderRadius: 4,
    },
});
