import { StyleSheet } from 'react-native';
import { colors } from '../../theme/colors';

export const ProgressBarStyles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        paddingVertical: '1.5%',
    },
    titles: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    title: {
        fontSize: 12,
        fontFamily: 'Inter_500Medium',
        color: colors.primary,
    },
    subTitle: {
        fontSize: 11,
        fontFamily: 'Inter_500Medium',
        color: colors.textSecondary,
    },
    progressBar: {
        flex: 1,
        paddingVertical: '1.5%',
    },
    icon: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    bar: {
        flex: 7,
    },
});
