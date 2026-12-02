import { GestureResponderEvent, TextInput, TextInputProps, TouchableOpacity, View } from 'react-native';
import { InputStyles as styles } from '../styles';
import { SearchInputStyles as styles_ } from './styles';
import { MaterialIcons as Icon } from '@expo/vector-icons';
import { useEffect, useState } from 'react';
import { colors } from '../../../theme/colors';

interface Properties extends TextInputProps {
    searchEvent: (event: GestureResponderEvent) => void;
    value?: string;
    onChangeText?: (text: string) => void;
}

export function SearchInput(properties: Properties) {
    const [opacity, setOpacity] = useState(0.5);

    useEffect(() => {
        setOpacity(properties.value ? 1 : 0.5);
    }, [properties.value]);

    return (
        <View>
            <TextInput
                {...properties}
                maxFontSizeMultiplier={14}
                placeholder="Pesquisar cliente"
                placeholderTextColor={colors.textSecondary}
                style={styles.input}
            />
            <TouchableOpacity
                disabled={!properties.value}
                onPress={properties.searchEvent}
                style={[styles_.button, { opacity: opacity }]}
            >
                <Icon name="search" size={24} color="white" />
            </TouchableOpacity>
        </View>
    );
}
