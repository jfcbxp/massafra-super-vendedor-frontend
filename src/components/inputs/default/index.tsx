import { TextInput, TextInputProps } from 'react-native';
import { InputStyles as styles } from '../styles';
import { colors } from '../../../theme/colors';

interface Properties extends TextInputProps {}

export function Input(properties: Properties) {
    return <TextInput {...properties} maxFontSizeMultiplier={14} placeholderTextColor={colors.textSecondary} style={styles.input} />;
}
