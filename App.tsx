import { NavigationContainer } from '@react-navigation/native';
import { Platform, StyleSheet, SafeAreaView } from 'react-native';
import 'react-native-gesture-handler';
import Provider from './src/context';
import Routes from './src/routes';
import {
    useFonts,
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
} from '@expo-google-fonts/inter';
import * as Notifications from 'expo-notifications';
import { SchedulableTriggerInputTypes } from 'expo-notifications';
import { colors } from './src/theme/colors';

export default function App() {
    let [fontsLoaded] = useFonts({
        Inter_400Regular,
        Inter_500Medium,
        Inter_600SemiBold,
        Inter_700Bold,
    });
    if (!fontsLoaded) {
        return null;
    }

    if (Platform.OS !== 'web') {
        Notifications.setNotificationHandler({
            handleNotification: async () => ({
                shouldShowAlert: true,
                shouldShowBanner: true,
                shouldShowList: true,
                shouldPlaySound: true,
                shouldSetBadge: true,
            }),
        });

        Notifications.scheduleNotificationAsync({
            content: {
                title: 'Bom dia super vendedor(a)!! 😊',
                body: 'Lembre-se de conferir se temos aniversariantes na carteira hoje. 👩‍🦰',
            },
            trigger: { type: SchedulableTriggerInputTypes.DAILY, hour: 10, minute: 1 },
        }).catch((error) => console.error('Failed to schedule daily reminder', error));
    }

    return (
        <SafeAreaView style={styles.container}>
            <NavigationContainer>
                <Provider>
                    <Routes />
                </Provider>
            </NavigationContainer>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
});

