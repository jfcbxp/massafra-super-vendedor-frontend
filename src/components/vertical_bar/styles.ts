import { StyleSheet } from 'react-native';
import { colors } from '../../theme/colors';

export const VerticalBarStyles = StyleSheet.create({
    container: {
        alignItems: 'center',
        justifyContent: 'flex-end',
    },
    bar: {
        width: 16,
        borderRadius: 8,
        backgroundColor: colors.brandOrange,
        marginHorizontal: 8,
    },
    selected: {
        width: 16,
        height: '100%',
        borderRadius: 8,
        backgroundColor: colors.brandYellow,
    },
    title: {
        fontSize: 12,
        fontFamily: 'Inter_500Medium',
        color: 'white',
    },
});
