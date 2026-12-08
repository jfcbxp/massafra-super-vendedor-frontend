import { StatusBar, View, Text, Pressable, ScrollView, useWindowDimensions } from 'react-native';
import { MaterialIcons as Icon } from '@expo/vector-icons';
import { StackScreenProps } from '@react-navigation/stack';
import { StackParams } from '../../types/stack.params';
import { HomeStyles as styles } from './styles';
import { HomeHeader } from '../../components/headers/home';
import { Container } from '../../components/container';
import { NavigationButton } from '../../components/buttons/navigation';
import { ProgressBar } from '../../components/progress_bar';
import { useContext, useEffect, useState } from 'react';
import { Context } from '../../context';
import { useMetaService } from '../../services/meta.service';
import { Meta } from '../../models/meta.model';
import { getHomeMetricTargets } from '../../utils/home-metric-targets';
import { colors } from '../../theme/colors';

interface Properties extends StackScreenProps<StackParams, 'Home'> {}

export default function Home({ navigation }: Properties) {
    const context = useContext(Context);
    const { height } = useWindowDimensions();
    const [meta, setMeta] = useState<Meta>();
    const metaService = useMetaService();

    useEffect(() => {
        reload();
    }, []);

    const init = async () => {
        if (context.user) {
            await metaService.get(context.user.sub).then((_meta) => {
                if (_meta) {
                    setMeta(_meta);
                }
            });
        }
    };

    const reload = () => {
        context.startLoading();
        init()
            .finally(() => context.stopLoading())
            .catch(() => context.showDialog('noData'));
    };

    const metricTargets = meta ? getHomeMetricTargets(meta.empresa) : undefined;

    return (
        <View style={[styles.container, { maxHeight: height }]}>
            <HomeHeader type={meta?.tipoVendedor} />
            <ScrollView
                testID="home-content-scroll"
                style={styles.body}
                contentContainerStyle={styles.bodyContent}
                showsVerticalScrollIndicator={false}
            >
                <View style={styles.navigator} testID="home-navigation">
                    <Pressable
                        accessibilityRole="button"
                        accessibilityLabel="Criar um novo orçamento"
                        onPress={() => navigation.navigate('Quote')}
                        style={styles.quoteAction}
                        testID="nav-button-orçamento"
                    >
                        <View style={styles.quoteActionIcon}>
                            <Icon name="shopping-cart" size={24} color={colors.surface} />
                        </View>
                        <View style={styles.quoteActionCopy}>
                            <Text style={styles.quoteActionTitle}>Novo orçamento</Text>
                            <Text style={styles.quoteActionSubtitle}>Monte sua proposta em poucos passos</Text>
                        </View>
                        <Icon name="chevron-right" size={24} color={colors.surface} />
                    </Pressable>
                    <View style={styles.quickActions}>
                        <NavigationButton
                            title="Faturamento"
                            icon="bar-chart"
                            onPress={() => navigation.navigate('Billing')}
                        />
                        <NavigationButton
                            title="Carteira"
                            icon="account-balance-wallet"
                            onPress={() => navigation.navigate('Wallet')}
                        />
                    </View>
                </View>
                <View style={styles.bottom}>
                    <Container title="Apuração" onReload={reload} disabled={meta ? true : false}>
                        {meta ? (
                            <>
                                {meta.dataAtualizacao && meta.horaAtualizacao ? (
                                    <Text style={styles.title}>
                                        Última atualização: {meta.dataAtualizacao} às {meta.horaAtualizacao}
                                    </Text>
                                ) : undefined}
                                <ProgressBar
                                    title="Período atual"
                                    step={meta.progressoPeriodo}
                                    steps={100}
                                    period={`${meta.dataInicial} a ${meta.dataFinal}`}
                                    type="date"
                                />
                                <View style={styles.divider} />
                                {meta.metaValor > 0 ? (
                                    <ProgressBar
                                        title="Base de vendas"
                                        step={meta.totalVendido}
                                        steps={meta.metaValor}
                                        type="money"
                                    />
                                ) : (
                                    <Text style={styles.metric}>
                                        Base de vendas:{' '}
                                        {meta.totalVendido.toLocaleString('pt-BR', {
                                            style: 'currency',
                                            currency: 'BRL',
                                        })}
                                    </Text>
                                )}
                                <View style={styles.divider} />
                                {meta.saldoBase > 0 && (
                                    <>
                                        <ProgressBar
                                            title="Meta mínima"
                                            step={meta.totalVendido}
                                            steps={meta.saldoBase}
                                            type="money"
                                        />
                                        <View style={styles.divider} />
                                    </>
                                )}
                                {metricTargets ? (
                                    <ProgressBar
                                        title="Peças vendidas"
                                        step={meta.quantidadeItens}
                                        steps={metricTargets.quantityItems}
                                        type="number"
                                    />
                                ) : (
                                    <Text style={styles.metric}>
                                        Peças vendidas: {meta.quantidadeItens.toLocaleString('pt-BR')}
                                    </Text>
                                )}
                                <View style={styles.divider} />
                                {meta.dias > 0 && (
                                    <ProgressBar
                                        title="Dias com venda"
                                        step={meta.diasTrabalhados}
                                        steps={meta.dias}
                                        type="number"
                                    />
                                )}
                                <View style={styles.divider} />
                                {metricTargets ? (
                                    <ProgressBar
                                        title="Vendas"
                                        step={meta.quantidadeVendas}
                                        steps={metricTargets.quantitySales}
                                        type="number"
                                    />
                                ) : (
                                    <Text style={styles.metric}>
                                        Vendas: {meta.quantidadeVendas.toLocaleString('pt-BR')}
                                    </Text>
                                )}
                                <View style={styles.divider} />
                                {metricTargets ? (
                                    <ProgressBar
                                        title="Ticket médio"
                                        step={meta.ticketMedio}
                                        steps={metricTargets.averageTicket}
                                        type="money"
                                    />
                                ) : (
                                    <Text style={styles.metric}>
                                        Ticket médio:{' '}
                                        {meta.ticketMedio.toLocaleString('pt-BR', {
                                            style: 'currency',
                                            currency: 'BRL',
                                        })}
                                    </Text>
                                )}
                                <Text style={styles.subtitle}>
                                    A apuração considera as vendas e devoluções deste vendedor no período.
                                </Text>
                            </>
                        ) : (
                            <Text style={styles.subtitle}>
                                Não há meta para este período ou vendas recentes associadas ao vendedor.
                            </Text>
                        )}
                    </Container>
                </View>
            </ScrollView>
            <StatusBar barStyle="light-content" />
        </View>
    );
}
