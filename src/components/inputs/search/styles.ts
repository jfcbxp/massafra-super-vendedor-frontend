import { StyleSheet } from 'react-native';
import { colors } from '../../../theme/colors';

export const SearchInputStyles = StyleSheet.create({
    button: {
        position: 'absolute',
        borderRadius: 90,
        top: 2,
        right: 2,
        padding: 6,
        backgroundColor: colors.primary,
    },
});
