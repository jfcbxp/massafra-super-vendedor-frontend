import { TextInput, TextInputProps } from 'react-native';
import { InputStyles as styles } from '../styles';
import { colors } from '../../../theme/colors';

interface Properties extends TextInputProps {}

export function CodeInput(properties: Properties) {
    return (
        <TextInput
            {...properties}
            autoCapitalize="none"
            maxFontSizeMultiplier={14}
            placeholder="Código do vendedor"
            placeholderTextColor={colors.textSecondary}
            maxLength={6}
            keyboardType="number-pad"
            style={styles.input}
        />
    );
}
