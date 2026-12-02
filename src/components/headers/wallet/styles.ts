import { StyleSheet } from 'react-native';
import { colors } from '../../../theme/colors';

export const WalletHeaderStyles = StyleSheet.create({
    container: {
        flex: 1,
        maxWidth: 550,
        width: '100%',
    },
    head: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: '5%',
    },
    field: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'space-around',
    },
    title: {
        fontSize: 24,
        fontFamily: 'Inter_700Bold',
        color: colors.surface,
        marginLeft: '2.5%',
    },
    text: {
        fontSize: 14,
        fontFamily: 'Inter_500Medium',
        color: colors.surface,
    },
});
