import { StyleSheet } from 'react-native';
import { colors } from '../../../theme/colors';
import { contentWidth, fontSizes, lineHeights, radii, spacing } from '../../../theme/tokens';

export const BillingHeaderStyles = StyleSheet.create({
    container: {
        flex: 1,
        width: '100%',
        maxWidth: contentWidth,
        justifyContent: 'flex-end',
    },
    head: {
        minHeight: 64,
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.sm,
        paddingBottom: spacing.xs,
    },
    backButton: {
        width: 48,
        height: 48,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: radii.pill,
        backgroundColor: 'rgba(255,255,255,0.12)',
    },
    titleGroup: {
        flex: 1,
        gap: spacing.xs,
    },
    title: {
        fontSize: fontSizes.heading,
        lineHeight: lineHeights.heading,
        fontFamily: 'Inter_700Bold',
        color: colors.surface,
    },
    subtitle: {
        fontSize: fontSizes.caption,
        lineHeight: lineHeights.body,
        fontFamily: 'Inter_400Regular',
        color: 'rgba(255,255,255,0.78)',
    },
});
