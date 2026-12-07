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
        justifyContent: 'flex-start',
    },
    navigator: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'center',
        alignContent: 'flex-start',
        rowGap: 12,
        columnGap: 12,
        paddingTop: 14,
        paddingBottom: 14,
        maxWidth: 550,
        width: '100%',
    },
    bottom: {
        flex: 1,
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
    metric: {
        fontSize: 14,
        fontFamily: 'Inter_500Medium',
        color: colors.textSecondary,
        lineHeight: 20,
    },
    divider: {
        height: 1,
        backgroundColor: colors.border,
        marginVertical: 7,
    },
});
