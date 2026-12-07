import { useContext } from 'react';
import { View, Image, Text } from 'react-native';
import { HomeHeaderStyles as styles } from './styles';
import { MaterialIcons as Icon } from '@expo/vector-icons';
import { Context } from '../../../context';
import { colors } from '../../../theme/colors';

interface Properties {
    type?: string
}

export function HomeHeader(properties: Properties) {
    const context = useContext(Context);
    return (
        <View style={styles.container}>
            <View style={styles.portrait}>
                <Image
                    source={require('../../../assets/massafra-mark.png')}
                    style={{
                        width: 56,
                        height: 56,
                        backgroundColor: colors.brandYellow,
                        borderWidth: 2,
                        borderColor: colors.primaryDark,
                        borderRadius: 90,
                    }}
                />
            </View>
            <View style={styles.titles}>
                <Text style={styles.title} data-testid="app-title">{context.user?.fullName.trim()}</Text>
                <Text style={styles.subTitle} data-testid="app-subtitle">
                    {context.user?.role[0] == 'ROLE_USER' ? 'Vendedor' : undefined}
                    {properties.type ? ` ${properties.type}` : undefined}
                </Text>
            </View>
            <View style={styles.logout}>
                <Icon
                    name="logout"
                    size={32}
                    color="white"
                    style={{ marginLeft: 'auto' }}
                    onPress={() => context.signOut()}
                />
            </View>
        </View>
    );
}
