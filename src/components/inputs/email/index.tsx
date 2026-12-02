import { TextInput, TextInputProps } from 'react-native';
import { InputStyles as styles } from '../styles';
import { colors } from '../../../theme/colors';

interface Properties extends TextInputProps {}

export function EmailInput(properties: Properties) {
    return (
        <TextInput
            {...properties}
            textContentType="emailAddress"
            keyboardType="email-address"
            autoCapitalize="none"
            maxFontSizeMultiplier={14}
            placeholder="E-mail"
            placeholderTextColor={colors.textSecondary}
            style={styles.input}
        />
    );
}
