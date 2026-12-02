import { TouchableOpacity, TouchableOpacityProps } from 'react-native';
import { FloatingButtonStyles as styles } from './styles';
import { colors } from '../../../theme/colors';
import { MaterialIcons as Icon } from '@expo/vector-icons';

interface Properties extends TouchableOpacityProps {}

export function FloatingButton(properties: Properties) {
    return (
        <TouchableOpacity {...properties} style={styles.button}>
            <Icon name="add" size={48} color={colors.primary} />
        </TouchableOpacity>
    );
}
