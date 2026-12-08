import { useContext } from 'react';
import { View, Image, Text, Pressable } from 'react-native';
import { HomeHeaderStyles as styles } from './styles';
import { MaterialIcons as Icon } from '@expo/vector-icons';
import { Context } from '../../../context';
import { colors } from '../../../theme/colors';

interface Properties {
    type?: string
}

export function HomeHeader(properties: Properties) {
    const context = useContext(Context);
    const firstName = context.user?.fullName.trim().split(/\s+/)[0] || 'vendedor';

    return (
        <View style={styles.container}>
            <View style={styles.portrait}>
                <Image source={require('../../../assets/massafra-mark.png')} style={styles.logo} />
            </View>
            <View style={styles.titles}>
                <Text style={styles.title} data-testid="app-title">Olá, {firstName}</Text>
                <Text style={styles.subTitle} data-testid="app-subtitle">
                    {context.user?.role[0] === 'ROLE_USER' ? 'Vendedor' : 'Bem-vindo'}
                    {properties.type ? ` · ${properties.type}` : ''}
                </Text>
            </View>
            <Pressable
                accessibilityRole="button"
                accessibilityLabel="Sair da conta"
                style={styles.logout}
                onPress={() => context.signOut()}
            >
                <Icon
                    name="logout"
                    size={24}
                    color={colors.primary}
                />
            </Pressable>
        </View>
    );
}
