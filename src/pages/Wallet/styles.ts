import { Dimensions, StyleSheet } from 'react-native';
import { colors } from '../../theme/colors';

export const WalletStyles = StyleSheet.create({
    container: {
        flex: 1,
        maxHeight: Dimensions.get('window').height,
        backgroundColor: colors.background,
    },
    top: {
        flex: 0.8,
        backgroundColor: colors.primary,
        paddingHorizontal: '2.5%',
        alignItems: 'center',
        justifyContent: 'center',
    },
    bottom: {
        flex: 1.2,
        paddingHorizontal: '2.5%',
        alignItems: 'center',
        justifyContent: 'center',
    },
    overview: {
        flex: 0.3,
        backgroundColor: colors.surface,
        alignItems: 'center',
        justifyContent: 'space-around',
        marginTop: '1.5%',
        marginHorizontal: '2.5%',
        borderRadius: 8,
        maxWidth: 550,
        width: '100%',
    },
    list: {
        flex: 1.6,
        margin: '1.5%',
        zIndex: -1,
        maxWidth: 550,
        width: '100%',
    },
    overviewText: {
        fontSize: 24,
        fontFamily: 'Inter_700Bold',
        color: colors.primary,
    },
});
