import { StyleSheet } from 'react-native';
import { colors } from '../../theme/colors';

export const IconsStyles = StyleSheet.create({
    icons: {
        flexDirection: 'row',
        position: 'relative',
        right: 0,
        gap: 32,
    },
    icon: {
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.primary,
        padding: 8,
        borderRadius: 4,
        zIndex: 99,
    },
});
