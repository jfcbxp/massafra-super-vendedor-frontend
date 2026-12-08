import { StyleSheet } from 'react-native';
import { colors } from '../../theme/colors';
import { fontSizes, spacing } from '../../theme/tokens';

export const ProgressBarStyles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: spacing.xs,
    },
    titles: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        columnGap: spacing.xs,
    },
    title: {
        fontSize: fontSizes.body,
        fontFamily: 'Inter_500Medium',
        color: colors.primary,
        flexShrink: 1,
    },
    subTitle: {
        fontSize: fontSizes.caption,
        fontFamily: 'Inter_500Medium',
        color: colors.textSecondary,
        textAlign: 'right',
        flexShrink: 1,
    },
    progressBar: {
        paddingTop: spacing.xs,
    },
    icon: {
        width: 48,
        alignItems: 'center',
        justifyContent: 'center',
    },
    bar: {
        flex: 1,
    },
});
