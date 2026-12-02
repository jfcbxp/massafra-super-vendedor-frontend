import { Pressable, PressableProps, Text, View } from 'react-native';
import { MaterialIcons as Icon } from '@expo/vector-icons';
import { NavigationButtonStyles as styles } from './styles';
import { colors } from '../../../theme/colors';

interface Properties extends PressableProps {
    icon: keyof typeof Icon.glyphMap;
    title: string;
}

export function NavigationButton(properties: Properties) {
    return (
        <Pressable {...properties} style={styles.container} testID={`nav-button-${properties.title.toLowerCase()}`}>
            <View style={styles.area}>
                <Icon name={properties.icon} size={42} color={colors.accent} style={{ alignSelf: 'center' }} />
                <Text style={styles.text}>{properties.title}</Text>
            </View>
        </Pressable>
    );
}
