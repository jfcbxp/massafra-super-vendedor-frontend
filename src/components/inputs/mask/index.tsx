import { TextInputMask, TextInputMaskProps } from 'react-native-masked-text';
import { InputStyles as styles } from '../styles';
import { colors } from '../../../theme/colors';

interface Properties extends TextInputMaskProps {}

export function MaskedInput(properties: Properties) {
    return (
        <TextInputMask
            {...properties}
            includeRawValueInChangeText={true}
            placeholderTextColor={colors.textSecondary}
            style={[styles.input, { width: '47.5%' }]}
        />
    );
}
