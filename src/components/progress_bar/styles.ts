import { StyleSheet } from 'react-native';
import { colors } from '../../theme/colors';

export const ProgressBarStyles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 8,
    },
    titles: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        columnGap: 8,
    },
    title: {
        fontSize: 14,
        fontFamily: 'Inter_500Medium',
        color: colors.primary,
        flexShrink: 1,
    },
    subTitle: {
        fontSize: 12,
        fontFamily: 'Inter_500Medium',
        color: colors.textSecondary,
        textAlign: 'right',
        flexShrink: 1,
    },
    progressBar: {
        paddingTop: 6,
    },
    icon: {
        width: 40,
        alignItems: 'center',
        justifyContent: 'center',
    },
    bar: {
        flex: 1,
    },
});
