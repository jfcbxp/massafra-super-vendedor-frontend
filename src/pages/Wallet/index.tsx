import { StackScreenProps } from '@react-navigation/stack';
import { StatusBar, View, useWindowDimensions } from 'react-native';
import { StackParams } from '../../types/stack.params';
import { WalletStyles as styles } from './styles';
import { Picker } from '../../components/buttons/picker';
import { ItemType } from 'react-native-dropdown-picker';
import { useEffect, useState, useContext } from 'react';
import { Context } from '../../context';
import { WalletHeader } from '../../components/headers/wallet';
import { WalletList } from '../../components/lists/wallet';
import { WalletStatusEnum } from '../../enums/wallet.status.enum';
import { useWalletService } from '../../services/wallet.service';
import { Wallet as WalletModel } from '../../models/wallet.model';
import { WalletTotalizer } from '../../models/wallet.totalizer.model';
import { useWalletWalletTotalizerService } from '../../services/wallet.totalizers.service';
import { getDateNow } from '../../services/date.time.service';
interface Properties extends StackScreenProps<StackParams, 'Wallet'> {}

export default function Wallet({ navigation }: Properties) {
    const context = useContext(Context);
    const { height } = useWindowDimensions();
    const [items, setItems] = useState<ItemType<WalletStatusEnum>[]>();
    const [value, setValue] = useState(WalletStatusEnum.TODOS);
    const [open, setOpen] = useState(false);
    const [wallets, setWallets] = useState<WalletModel[]>();
    const [walletsReponse, setWalletsResponse] = useState<WalletModel[]>();
    const [totalizer, setTotalizer] = useState<WalletTotalizer>();
    const walletService = useWalletService();
    const walletTotalizerService = useWalletWalletTotalizerService();

    useEffect(() => {
        const focusListener = navigation.addListener('focus', () => {
            context.startLoading();
            init().finally(context.stopLoading);
        });
        return focusListener;
    }, [navigation]);

    const init = async () => {
        await Promise.all([
            walletService.get(context.user?.sub!),
            walletTotalizerService.getActives(context.user?.sub!),
        ]).then(async ([walletResponse, totalizerResponse]) => {
            if (!walletResponse.length) {
                context.showDialog('noData');
            } else {
                setWallets(walletResponse);
                setWalletsResponse(walletResponse);
                setTotalizer(totalizerResponse);
                handlePicker();
            }
        });
    };

    const handlePicker = () => {
        setItems(
            Object.entries(WalletStatusEnum).flatMap((stat): ItemType<WalletStatusEnum> => {
                return { value: stat[1], label: stat[1] };
            }),
        );
    };

    const handleFilter = () => {
        if (walletsReponse) {
            if (value == WalletStatusEnum.TODOS) {
                setWallets(walletsReponse);
            } else {
                if (value == WalletStatusEnum.ANIVERSARIANTES_DIA) {
                    setWallets(
                        walletsReponse.filter((element) => {
                            if (element.nascimento) {
                                let dateElement = element.nascimento.split('/');
                                let eDayMonth = dateElement[0] + '/' + dateElement[1];
                                let dateNow = getDateNow().split('/');
                                let nDayMonth = dateNow[0] + '/' + dateNow[1];
                                if (eDayMonth == nDayMonth) {
                                    return element;
                                }
                            }
                        }),
                    );
                } else {
                    setWallets(
                        walletsReponse.filter((element) => {
                            return element.situacao.includes(value);
                        }),
                    );
                }
            }
        }
    };

    return (
        <View style={[styles.container, { maxHeight: height }]}>
            <View style={styles.top}>
                <WalletHeader
                    total={totalizer?.total ?? 0}
                    actives={totalizer?.ativos ?? 0}
                    preInactives={totalizer?.preInativos ?? 0}
                    inactives={totalizer?.inativos ?? 0}
                />
            </View>
            <View style={styles.bottom}>
                <View style={styles.overview}>
                    <View style={{ width: '90%' }}>
                        <Picker
                            items={items ? items : []}
                            value={value}
                            setValue={setValue}
                            open={open}
                            setOpen={setOpen}
                            onChangeValue={handleFilter}
                            placeholder="Todos"
                        />
                    </View>
                </View>
                <View style={styles.list}>
                    <WalletList data={wallets} />
                </View>
            </View>
            <StatusBar barStyle="light-content" />
        </View>
    );
}
