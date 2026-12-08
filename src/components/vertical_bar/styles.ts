import { StyleSheet } from 'react-native';
import { colors } from '../../theme/colors';
import { fontSizes, radii, spacing } from '../../theme/tokens';

export const VerticalBarStyles = StyleSheet.create({
    container: {
        alignItems: 'center',
        justifyContent: 'flex-end',
    },
    bar: {
        width: 16,
        borderRadius: radii.pill,
        backgroundColor: colors.brandOrange,
        marginHorizontal: spacing.xs,
        overflow: 'hidden',
    },
    selected: {
        width: 16,
        height: '100%',
        borderRadius: radii.pill,
        backgroundColor: colors.brandYellow,
    },
    title: {
        fontSize: fontSizes.caption,
        fontFamily: 'Inter_500Medium',
        color: colors.surface,
    },
});
