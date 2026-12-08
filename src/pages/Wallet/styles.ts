import { StyleSheet } from 'react-native';
import { colors } from '../../theme/colors';
import { contentWidth, radii, spacing } from '../../theme/tokens';

export const WalletStyles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    top: {
        flex: 0.85,
        backgroundColor: colors.primary,
        paddingHorizontal: spacing.md,
        paddingVertical: spacing.xs,
        alignItems: 'center',
        justifyContent: 'center',
        borderBottomLeftRadius: radii.lg,
        borderBottomRightRadius: radii.lg,
    },
    bottom: {
        flex: 1.15,
        minHeight: 0,
        paddingHorizontal: spacing.md,
        paddingTop: spacing.sm,
        alignItems: 'center',
        justifyContent: 'flex-start',
    },
    overview: {
        position: 'relative',
        zIndex: 2,
        elevation: 2,
        minHeight: 72,
        justifyContent: 'center',
        padding: spacing.xs,
        backgroundColor: colors.surface,
        borderRadius: radii.md,
        borderWidth: 1,
        borderColor: colors.border,
        marginBottom: spacing.xs,
        maxWidth: contentWidth,
        width: '100%',
    },
    list: {
        flex: 1,
        minHeight: 0,
        width: '100%',
        maxWidth: contentWidth,
        zIndex: 1,
        elevation: 1,
    },
});
