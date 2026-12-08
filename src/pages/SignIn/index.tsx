import { Image, StatusBar, Text, View, useWindowDimensions } from 'react-native';
import { StackScreenProps } from '@react-navigation/stack';
import { StackParams } from '../../types/stack.params';
import { SignInStyles as styles } from './styles';
import { CodeInput } from '../../components/inputs/code';
import { PasswordInput } from '../../components/inputs/password';
import { useContext, useEffect, useState } from 'react';
import { Button } from '../../components/buttons/button';
import { Context } from '../../context';
import { Picker } from '../../components/buttons/picker';

interface Properties extends StackScreenProps<StackParams, 'SignIn'> {}

const companies = [
    { label: '01 - Massafra', value: '01' },
    { label: '08 - Design', value: '08' },
];

export default function SignIn({ navigation }: Properties) {
    const { height } = useWindowDimensions();
    const [code, setCode] = useState('');
    const [password, setPassword] = useState('');
    const [company, setCompany] = useState<string | null>(null);
    const [companyPickerOpen, setCompanyPickerOpen] = useState(false);
    const context = useContext(Context);

    useEffect(() => {
        context.stopLoading();
    }, []);

    const signIn = async () => {
        if (company) {
            await context.signIn(code, password, company);
        }
    };

    return (
        <View style={[styles.container, { maxHeight: height }]}>
            <View style={styles.content}>
                <View style={styles.brand}>
                    <View style={styles.logoWrap}>
                        <Image source={require('../../assets/massafra-mark.png')} style={styles.logo} />
                    </View>
                    <Text style={styles.title}>Olá, vendedor</Text>
                    <Text style={styles.subtitle}>Entre para acessar seu painel Massafra.</Text>
                </View>
                <View style={styles.formCard}>
                <CodeInput value={code} onChangeText={setCode} />
                <PasswordInput value={password} onChangeText={setPassword} />
                <Text style={styles.label}>Loja</Text>
                <Picker
                    items={companies}
                    value={company}
                    setValue={setCompany}
                    open={companyPickerOpen}
                    setOpen={setCompanyPickerOpen}
                    placeholder="Selecione a loja"
                    testID="company-picker"
                />
                <Button
                    title="Entrar"
                    disabled={code.length !== 6 || !password || !company}
                    onPress={signIn}
                />
                </View>
                <Text style={styles.support}>Precisa de acesso? Solicite ao setor de T.I.</Text>
            </View>
            <StatusBar barStyle="dark-content" />
        </View>
    );
}
