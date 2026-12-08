import { StyleSheet } from 'react-native';
import { colors } from '../../../theme/colors';
import { radii, spacing } from '../../../theme/tokens';

export const SearchInputStyles = StyleSheet.create({
    button: {
        position: 'absolute',
        borderRadius: radii.pill,
        top: 2,
        right: 2,
        padding: spacing.xs,
        backgroundColor: colors.primary,
    },
});
