import DropDownPicker, { DropDownPickerProps, ValueType } from 'react-native-dropdown-picker';
import { PickerStyles as styles } from './styles';
import { Text, TouchableOpacity, View } from 'react-native';

interface ItemType<T> {
    label: string;
    value: T;
}

export function Picker<T extends ValueType>(properties: DropDownPickerProps<T>) {
    return (
        <DropDownPicker<T>
            {...properties}
            textStyle={styles.font}
            labelStyle={styles.font}
            placeholderStyle={styles.placeholder}
            dropDownContainerStyle={styles.dropdown}
            maxHeight={320}
            style={styles.picker}
        />
    );
}

export interface PickerButtonProps<T> {
    items: ItemType<T>[];
    value: T | undefined;
    setValue: (val: T | undefined) => void;
    open: boolean;
    setOpen: (val: boolean) => void;
    placeholder: string;
    label?: string;
    disabled?: boolean;
}

export function PickerButton<T>(properties: PickerButtonProps<T>) {
    return (
        <View style={styles.container}>
            <TouchableOpacity
                onPress={() => {
                    properties.setOpen(true);
                }}
                style={styles.button}
                disabled={properties.disabled}
            >
                <Text style={styles.buttonText}>{properties.label || 'Selecionar'}</Text>
            </TouchableOpacity>
        </View>
    );
}
