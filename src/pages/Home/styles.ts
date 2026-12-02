import { Dimensions, StyleSheet } from 'react-native';
import { colors } from '../../theme/colors';

export const HomeStyles = StyleSheet.create({
    container: {
        flex: 1,
        maxHeight: Dimensions.get('window').height,
        backgroundColor: colors.background,
    },
    body: {
        flex: 12,
        paddingHorizontal: '5%',
        alignItems: 'center',
        justifyContent: 'center',
    },
    navigator: {
        flex: 2.8,
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        alignContent: 'flex-start',
        rowGap: 12,
        paddingTop: '2%',
        maxWidth: 550,
        width: '100%',
    },
    bottom: {
        flex: 5.2,
        paddingTop: '0.5%',
        maxWidth: 550,
        width: '100%',
    },
    title: {
        fontSize: 13,
        fontFamily: 'Inter_700Bold',
        color: colors.primary,
        alignSelf: 'flex-end',
    },
    subtitle: {
        fontSize: 12,
        fontFamily: 'Inter_500Medium',
        textAlign: 'center',
        color: colors.textSecondary,
    },
});
