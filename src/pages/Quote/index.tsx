import { useState } from 'react';
import {
    ActivityIndicator,
    FlatList,
    Keyboard,
    Modal,
    Pressable,
    Platform,
    ScrollView,
    StatusBar,
    Text,
    TextInput,
    View,
    useWindowDimensions,
} from 'react-native';
import { MaterialIcons as Icon } from '@expo/vector-icons';
import { StackScreenProps } from '@react-navigation/stack';
import ProductImage from '../../components/product-image';
import { Costumer } from '../../models/costumer.model';
import { Product } from '../../models/product.model';
import { PageResponse } from '../../models/page.response.model';
import { QuoteResponse } from '../../models/quote.response.model';
import { StackParams } from '../../types/stack.params';
import { useQuoteService } from '../../services/quote.service';
import {
    adjustSaleQuantity,
    normalizeSaleQuantity,
    parseSaleQuantityInput,
} from '../../utils/sale-quantity';
import { isStockUnavailable } from '../../utils/product-stock';
import { colors } from '../../theme/colors';
import {
    QUOTE_FOOTER_HEIGHT,
    QUOTE_HEADER_HEIGHT,
    QuoteStyles as styles,
} from './styles';

interface Properties extends StackScreenProps<StackParams, 'Quote'> {}

interface QuoteLine {
    product: Product;
    quantity: number;
}

const currency = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
});

const quantity = new Intl.NumberFormat('pt-BR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
});
const quantityInput = new Intl.NumberFormat('pt-BR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
    useGrouping: false,
});

const documentDigits = (document: string) => document.replace(/\D/g, '');

const customerInitials = (name: string) =>
    name
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((part) => part.charAt(0))
        .join('')
        .toUpperCase();

const getSaleLotSize = (product: Product): number | undefined =>
    typeof product.fatorVenda === 'number' &&
    Number.isFinite(product.fatorVenda) &&
    product.fatorVenda > 0
        ? product.fatorVenda
        : undefined;

const getProductUnit = (product: Product): string =>
    product.unidade.trim() || 'Unidade não informada';

const getSaleLotDescription = (product: Product): string => {
    const lotSize = getSaleLotSize(product);
    return lotSize !== undefined && lotSize !== 1
        ? ` · Lote de venda: ${quantity.format(lotSize)} ${getProductUnit(product)}`
        : '';
};

export default function Quote({ navigation }: Properties) {
    const quoteService = useQuoteService();
    const { width, height } = useWindowDimensions();
    const viewportHeight =
        Platform.OS === 'web' && typeof window !== 'undefined' ? window.innerHeight : height;
    const isWide = width >= 760;
    const [document, setDocument] = useState('');
    const [customerPage, setCustomerPage] = useState<PageResponse<Costumer>>();
    const [customer, setCustomer] = useState<Costumer>();
    const [customerModalVisible, setCustomerModalVisible] = useState(false);
    const [customerSearchError, setCustomerSearchError] = useState('');
    const [productSearch, setProductSearch] = useState('');
    const [productPage, setProductPage] = useState<PageResponse<Product>>();
    const [productModalVisible, setProductModalVisible] = useState(false);
    const [productSearchError, setProductSearchError] = useState('');
    const [expandedProductCode, setExpandedProductCode] = useState<string>();
    const [lines, setLines] = useState<QuoteLine[]>([]);
    const [quantityDrafts, setQuantityDrafts] = useState<Record<string, string>>({});
    const [searchingCustomer, setSearchingCustomer] = useState(false);
    const [searchingProducts, setSearchingProducts] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');
    const [createdQuote, setCreatedQuote] = useState<QuoteResponse>();

    const total = lines.reduce((sum, line) => sum + line.product.preco * line.quantity, 0);
    const showFooter = lines.length > 0 && !createdQuote;
    const activeStep = lines.length > 0 ? 3 : 2;
    const scrollMaxHeight = Math.max(
        0,
        viewportHeight - QUOTE_HEADER_HEIGHT - (showFooter ? QUOTE_FOOTER_HEIGHT : 0),
    );

    const findCustomer = async (page = 0) => {
        const search = document.trim();
        const digits = documentDigits(document);
        const numericDocument = /^[\d\s()./-]+$/.test(search) && digits.length > 0;
        const exactDocument = numericDocument && (digits.length === 11 || digits.length === 14);
        if (numericDocument && !exactDocument) {
            setCustomerSearchError('Informe o CPF/CNPJ completo ou pesquise pelo nome ou código do cliente.');
            return;
        }
        if (!exactDocument && search.length < 3) {
            setCustomerSearchError('Digite ao menos três caracteres do nome ou código do cliente.');
            return;
        }

        Keyboard.dismiss();
        setCustomerSearchError('');
        if (page === 0) {
            setCustomerPage(undefined);
        }
        setSearchingCustomer(true);
        try {
            const result = exactDocument
                ? await quoteService.getCustomersByDocument(digits, page)
                : await quoteService.getCustomersBySearch(search, page);
            setCustomerPage(result);
            if (result.totalElements === 0) {
                setCustomerSearchError('Nenhum cliente foi encontrado com essa busca.');
            }
        } catch (requestError) {
            setCustomerSearchError(quoteService.getErrorMessage(requestError));
        } finally {
            setSearchingCustomer(false);
        }
    };

    const findProducts = async (page = 0) => {
        if (productSearch.trim().length < 2) {
            setProductSearchError('Digite ao menos dois caracteres para pesquisar produtos.');
            return;
        }

        Keyboard.dismiss();
        setProductSearchError('');
        if (page === 0) {
            setProductPage(undefined);
        }
        setSearchingProducts(true);
        try {
            const result = await quoteService.getProducts(productSearch, page);
            setProductPage(result);
            if (result.totalElements === 0) {
                setProductSearchError('Nenhum produto encontrado com esse termo.');
            }
        } catch (requestError) {
            setProductSearchError(quoteService.getErrorMessage(requestError));
        } finally {
            setSearchingProducts(false);
        }
    };

    const addProduct = (product: Product) => {
        setError('');
        setLines((current) => {
            const lotSize = getSaleLotSize(product);
            const existing = current.find((line) => line.product.codigo === product.codigo);
            if (existing) {
                return current.map((line) =>
                    line.product.codigo === product.codigo
                        ? { ...line, quantity: adjustSaleQuantity(line.quantity, 1, lotSize) }
                        : line,
                );
            }
            return [...current, { product, quantity: normalizeSaleQuantity(1, lotSize) }];
        });
    };

    const changeQuantity = (codigo: string, delta: number) => {
        setLines((current) =>
            current
                .map((line) => {
                    if (line.product.codigo !== codigo) {
                        return line;
                    }
                    const lotSize = getSaleLotSize(line.product);
                    return {
                        ...line,
                        quantity: adjustSaleQuantity(line.quantity, delta, lotSize),
                    };
                })
                .filter((line) => line.quantity > 0),
        );
    };

    const commitQuantity = (codigo: string) => {
        const requested = parseSaleQuantityInput(quantityDrafts[codigo] ?? '');
        if (requested !== undefined) {
            setLines((current) =>
                current
                    .map((line) =>
                        line.product.codigo === codigo
                            ? {
                                  ...line,
                                  quantity: normalizeSaleQuantity(requested, getSaleLotSize(line.product)),
                              }
                            : line,
                    )
                    .filter((line) => line.quantity > 0),
            );
        }
        setQuantityDrafts((current) => {
            const next = { ...current };
            delete next[codigo];
            return next;
        });
    };

    const submit = async () => {
        const submittedLines = lines
            .map((line) => {
                const requested = parseSaleQuantityInput(quantityDrafts[line.product.codigo] ?? '');
                return requested === undefined
                    ? line
                    : {
                          ...line,
                          quantity: normalizeSaleQuantity(requested, getSaleLotSize(line.product)),
                      };
            })
            .filter((line) => line.quantity > 0);

        if (submittedLines.length === 0) {
            setError('Adicione ao menos um produto ao orçamento.');
            return;
        }

        setLines(submittedLines);
        setQuantityDrafts({});
        setError('');
        setSubmitting(true);
        try {
            const response = await quoteService.create({
                codigoCliente: customer?.codigo,
                lojaCliente: customer?.loja,
                itens: submittedLines.map((line) => ({
                    codigoProduto: line.product.codigo,
                    quantidade: line.quantity,
                })),
            });
            setCreatedQuote(response);
        } catch (requestError) {
            setError(quoteService.getErrorMessage(requestError));
        } finally {
            setSubmitting(false);
        }
    };

    const startNewQuote = () => {
        setCreatedQuote(undefined);
        setDocument('');
        setCustomer(undefined);
        setCustomerPage(undefined);
        setCustomerModalVisible(false);
        setCustomerSearchError('');
        setProductSearch('');
        setProductPage(undefined);
        setProductModalVisible(false);
        setProductSearchError('');
        setExpandedProductCode(undefined);
        setLines([]);
        setQuantityDrafts({});
        setError('');
    };

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <View style={styles.headerTop}>
                    <Pressable
                        accessibilityRole="button"
                        accessibilityLabel="Voltar para a home"
                        onPress={() => navigation.goBack()}
                        style={styles.backButton}
                    >
                        <Icon name="arrow-back" size={22} color={colors.surface} />
                    </Pressable>
                    <View style={styles.headerText}>
                        <Text style={styles.headerTitle} testID="quote-title">
                            Novo orçamento
                        </Text>
                        <Text style={styles.headerSubtitle}>Monte sua proposta em poucos passos</Text>
                    </View>
                    <View style={styles.draftBadge}>
                        <Icon name="edit-note" size={15} color={colors.surface} />
                        <Text style={styles.draftBadgeText}>NOVO</Text>
                    </View>
                </View>
                <View style={styles.progressRow}>
                    {['Cliente', 'Produtos', 'Revisão'].map((label, index) => {
                        const step = index + 1;
                        const complete = step < activeStep;
                        const current = step === activeStep;
                        return (
                            <View key={label} style={styles.progressItem}>
                                <View
                                    style={[
                                        styles.progressStep,
                                        complete && styles.progressStepComplete,
                                        current && styles.progressStepCurrent,
                                    ]}
                                >
                                    {complete ? (
                                        <Icon name="check" size={13} color={colors.primary} />
                                    ) : (
                                        <Text
                                            style={[
                                                styles.progressStepText,
                                                current && styles.progressStepTextCurrent,
                                            ]}
                                        >
                                            {step}
                                        </Text>
                                    )}
                                </View>
                                <Text
                                    style={[
                                        styles.progressLabel,
                                        current && styles.progressLabelCurrent,
                                    ]}
                                >
                                    {label}
                                </Text>
                                {index < 2 ? <View style={styles.progressConnector} /> : null}
                            </View>
                        );
                    })}
                </View>
            </View>

            <ScrollView
                style={[styles.scrollView, { maxHeight: scrollMaxHeight }]}
                contentContainerStyle={styles.scrollContent}
                keyboardShouldPersistTaps="handled"
                keyboardDismissMode="on-drag"
                nestedScrollEnabled
                showsVerticalScrollIndicator
                testID="quote-scroll-view"
            >
                <View style={styles.content}>
                    {createdQuote ? (
                        <View style={styles.successCard} testID="quote-success">
                            <View style={styles.successIconWrap}>
                                <Icon name="check" size={35} color={colors.surface} />
                            </View>
                            <Text style={styles.successTitle}>Orçamento criado!</Text>
                            <Text style={styles.successSubtitle}>
                                Seu orçamento foi enviado ao Protheus com sucesso.
                            </Text>
                            <View style={styles.successDetails}>
                                <Text style={styles.successCaption}>Nº do orçamento</Text>
                                <Text style={styles.successNumber}>{createdQuote.numero}</Text>
                            </View>
                            <View style={styles.successTotalRow}>
                                <Text style={styles.successTotalLabel}>Total estimado</Text>
                                <Text style={styles.successTotal}>
                                    {currency.format(createdQuote.total)}
                                </Text>
                            </View>
                            <Pressable
                                accessibilityRole="button"
                                onPress={startNewQuote}
                                style={styles.primaryButton}
                            >
                                <Text style={styles.primaryButtonText}>CRIAR NOVO ORÇAMENTO</Text>
                            </Pressable>
                        </View>
                    ) : (
                        <>
                            <View style={[styles.columns, isWide && styles.wideColumns]}>
                                <View style={styles.panel}>
                                    <View style={styles.stepHeading}>
                                        <View style={styles.stepIconBadge}>
                                            <Icon name="person-outline" size={20} color={colors.primary} />
                                        </View>
                                        <View style={styles.stepHeadingText}>
                                            <Text style={styles.stepEyebrow}>ETAPA 01</Text>
                                            <Text style={styles.sectionTitle}>Cliente</Text>
                                        </View>
                                        <View style={styles.optionalBadge}>
                                            <Text style={styles.optionalBadgeText}>OPCIONAL</Text>
                                        </View>
                                    </View>
                                    {customer ? (
                                        <>
                                            <View style={styles.selectedCustomer} testID="quote-selected-customer">
                                                <View style={styles.customerAvatar}>
                                                    <Text style={styles.customerAvatarText}>
                                                        {customerInitials(customer.nome)}
                                                    </Text>
                                                </View>
                                                <View style={styles.selectedCustomerText}>
                                                    <Text style={styles.customerName}>{customer.nome}</Text>
                                                    <Text style={styles.secondaryText}>
                                                        {customer.codigo}-{customer.loja}
                                                    </Text>
                                                    <Text style={styles.secondaryText}>{customer.cgc}</Text>
                                                </View>
                                                <Pressable
                                                    accessibilityRole="button"
                                                    accessibilityLabel="Alterar cliente"
                                                    onPress={() => {
                                                        setCustomerSearchError('');
                                                        setCustomerModalVisible(true);
                                                    }}
                                                    style={styles.smallAction}
                                                    testID="quote-open-customer-modal"
                                                >
                                                    <Text style={styles.smallActionText}>ALTERAR</Text>
                                                </Pressable>
                                            </View>
                                            <Pressable
                                                accessibilityRole="button"
                                                accessibilityLabel="Usar cliente padrão"
                                                onPress={() => {
                                                    setCustomer(undefined);
                                                    setCustomerPage(undefined);
                                                    setDocument('');
                                                }}
                                                style={styles.useDefaultButton}
                                            >
                                                <Text style={styles.useDefaultButtonText}>
                                                    Usar cliente padrão (000001)
                                                </Text>
                                            </Pressable>
                                        </>
                                    ) : (
                                        <>
                                            <Text style={styles.helperText}>
                                                Busque pelo CPF/CNPJ, nome ou código, se quiser. Sem seleção, será usado o cliente padrão do Protheus (000001).
                                            </Text>
                                            <Pressable
                                                accessibilityRole="button"
                                                accessibilityLabel="Abrir busca de clientes"
                                                onPress={() => {
                                                    setCustomerSearchError('');
                                                    setCustomerModalVisible(true);
                                                }}
                                                style={styles.openSearchModalButton}
                                                testID="quote-open-customer-modal"
                                            >
                                                <Icon name="search" size={20} color={colors.primary} />
                                                <Text style={styles.openSearchModalText}>BUSCAR CLIENTE</Text>
                                            </Pressable>
                                        </>
                                    )}
                                </View>

                                <View style={styles.panel}>
                                    <View style={styles.stepHeading}>
                                        <View style={styles.stepIconBadge}>
                                            <Icon name="inventory-2" size={19} color={colors.primary} />
                                        </View>
                                        <View style={styles.stepHeadingText}>
                                            <Text style={styles.stepEyebrow}>ETAPA 02</Text>
                                            <Text style={styles.sectionTitle}>Produtos</Text>
                                        </View>
                                        <View style={styles.countBadge}>
                                            <Text style={styles.countBadgeText}>{lines.length}</Text>
                                        </View>
                                    </View>
                                    <Text style={styles.helperText}>
                                        Consulte preços, referências e disponibilidade. O orçamento usa a tabela 1; o Protheus confirma os valores ao gravar.
                                    </Text>
                                    <Pressable
                                        accessibilityRole="button"
                                        accessibilityLabel="Abrir busca de produtos"
                                        onPress={() => {
                                            setProductSearchError('');
                                            setProductModalVisible(true);
                                        }}
                                        style={styles.openSearchModalButton}
                                        testID="quote-open-product-modal"
                                    >
                                        <Icon name="search" size={20} color={colors.primary} />
                                        <Text style={styles.openSearchModalText}>Explorar catálogo</Text>
                                        <Icon name="arrow-forward" size={17} color={colors.primary} />
                                    </Pressable>
                                </View>
                            </View>

                            <View style={styles.panel}>
                                <View style={styles.stepHeading}>
                                    <View style={styles.stepIconBadge}>
                                        <Icon name="receipt-long" size={19} color={colors.primary} />
                                    </View>
                                    <View style={styles.stepHeadingText}>
                                        <Text style={styles.stepEyebrow}>ETAPA 03</Text>
                                        <Text style={styles.sectionTitle}>Resumo do orçamento</Text>
                                    </View>
                                    <View style={styles.itemCountBadge}>
                                        <Text style={styles.itemCountBadgeText}>
                                            {lines.length} {lines.length === 1 ? 'item' : 'itens'}
                                        </Text>
                                    </View>
                                </View>
                                <Text style={styles.helperText}>
                                    Cliente: {customer ? `${customer.nome} (${customer.codigo}-${customer.loja})` : 'padrão do Protheus (000001)'}
                                </Text>
                                {lines.length === 0 ? (
                                    <Text style={styles.emptyText}>
                                        Os produtos adicionados aparecerão aqui.
                                    </Text>
                                ) : (
                                    lines.map((line) => (
                                        <View
                                            key={line.product.codigo}
                                            style={[styles.quoteLine, isWide && styles.wideQuoteLine]}
                                        >
                                            <View
                                                style={[
                                                    styles.quoteLineProduct,
                                                    isWide && styles.wideQuoteLineProduct,
                                                ]}
                                            >
                                                <View style={styles.quoteProductThumb}>
                                                    <ProductImage
                                                        productCode={line.product.codigo}
                                                        productName={line.product.descricao}
                                                        testID={`quote-line-image-${line.product.codigo}`}
                                                    />
                                                </View>
                                                <View style={styles.resultText}>
                                                    <Text style={styles.customerName}>{line.product.descricao}</Text>
                                                    <Text style={styles.secondaryText}>
                                                        Cód. {line.product.codigo} · Unidade {getProductUnit(line.product)}
                                                        {' · '}
                                                        {currency.format(line.product.preco)}
                                                        {getSaleLotDescription(line.product)}
                                                    </Text>
                                                </View>
                                            </View>
                                            <View style={[styles.quoteLineControls, isWide && styles.wideQuoteLineControls]}>
                                                <View style={styles.quantityControls}>
                                                    <Pressable
                                                        accessibilityRole="button"
                                                        accessibilityLabel={`Diminuir ${line.product.descricao}`}
                                                        onPress={() => changeQuantity(line.product.codigo, -1)}
                                                        style={styles.quantityButton}
                                                    >
                                                        <Icon name="remove" size={18} color={colors.primary} />
                                                    </Pressable>
                                                    <TextInput
                                                        accessibilityLabel={`Quantidade de ${line.product.descricao} em ${getProductUnit(line.product)}`}
                                                        keyboardType="decimal-pad"
                                                        onBlur={() => commitQuantity(line.product.codigo)}
                                                        onChangeText={(value) =>
                                                            setQuantityDrafts((current) => ({
                                                                ...current,
                                                                [line.product.codigo]: value,
                                                            }))
                                                        }
                                                        onSubmitEditing={() =>
                                                            commitQuantity(line.product.codigo)
                                                        }
                                                        selectTextOnFocus
                                                        style={styles.quantityInput}
                                                        value={
                                                            quantityDrafts[line.product.codigo] ??
                                                            quantityInput.format(line.quantity)
                                                        }
                                                    />
                                                    <Pressable
                                                        accessibilityRole="button"
                                                        accessibilityLabel={`Aumentar ${line.product.descricao}`}
                                                        onPress={() => changeQuantity(line.product.codigo, 1)}
                                                        style={styles.quantityButton}
                                                    >
                                                        <Icon name="add" size={18} color={colors.primary} />
                                                    </Pressable>
                                                </View>
                                                <Text style={styles.lineTotal}>
                                                    {currency.format(line.product.preco * line.quantity)}
                                                </Text>
                                            </View>
                                        </View>
                                    ))
                                )}
                                <View style={styles.paymentRow}>
                                    <Text style={styles.secondaryText}>Pagamento</Text>
                                    <Text style={styles.customerName}>À vista · CS</Text>
                                </View>
                                <View style={styles.totalRow}>
                                    <Text style={styles.totalLabel}>Total estimado</Text>
                                    <Text style={styles.totalValue}>{currency.format(total)}</Text>
                                </View>
                                <Text style={styles.helperText}>
                                    Sem descontos manuais. O valor final e a gravação são confirmados pelo Protheus.
                                </Text>
                            </View>
                        </>
                    )}

                    {error ? (
                        <View style={styles.errorBanner} accessibilityRole="alert" testID="quote-error">
                            <Icon name="error-outline" size={20} color={colors.danger} />
                            <Text style={styles.errorText}>{error}</Text>
                        </View>
                    ) : null}
                </View>
            </ScrollView>
            {showFooter ? (
                <View style={styles.stickyFooter}>
                    <View style={styles.footerSummary}>
                        <Text style={styles.footerItemCount}>
                            {lines.length} {lines.length === 1 ? 'produto selecionado' : 'produtos selecionados'}
                        </Text>
                        <Text style={styles.footerTotal}>{currency.format(total)}</Text>
                    </View>
                    <Pressable
                        accessibilityRole="button"
                        disabled={submitting}
                        onPress={submit}
                        style={[styles.primaryButton, submitting && styles.disabledButton]}
                        testID="quote-submit"
                    >
                        {submitting ? (
                            <ActivityIndicator color={colors.surface} />
                        ) : (
                            <>
                                <Icon name="check" size={19} color={colors.surface} />
                                <Text style={styles.primaryButtonText}>FINALIZAR ORÇAMENTO</Text>
                            </>
                        )}
                    </Pressable>
                </View>
            ) : null}
            <Modal
                visible={customerModalVisible}
                transparent
                animationType="slide"
                onRequestClose={() => {
                    setCustomerModalVisible(false);
                    setCustomerSearchError('');
                }}
                statusBarTranslucent
            >
                <View style={[styles.modalOverlay, !isWide && styles.mobileModalOverlay]}>
                    <View
                        style={[
                            styles.modalCard,
                            { height: Math.max(300, Math.min(viewportHeight - (isWide ? 32 : 12), 820)) },
                            !isWide && styles.mobileModalCard,
                            isWide && styles.wideModalCard,
                        ]}
                        testID="quote-customer-modal"
                    >
                        <View style={styles.modalHeader}>
                            <View style={styles.modalTitleGroup}>
                                <Text style={styles.modalTitle}>Selecionar cliente</Text>
                                <Text style={styles.modalSubtitle}>
                                    Busque por CPF/CNPJ, nome ou código
                                </Text>
                            </View>
                            <Pressable
                                accessibilityRole="button"
                                accessibilityLabel="Fechar busca de clientes"
                                onPress={() => {
                                    setCustomerModalVisible(false);
                                    setCustomerSearchError('');
                                }}
                                style={styles.modalCloseButton}
                                testID="quote-close-customer-modal"
                            >
                                <Icon name="close" size={23} color={colors.text} />
                            </Pressable>
                        </View>

                        <View style={styles.modalSearchRow}>
                            <View style={styles.searchField}>
                                <Icon name="search" size={19} color={colors.textSecondary} />
                                <TextInput
                                    accessibilityLabel="CPF, CNPJ, nome ou código do cliente"
                                    value={document}
                                    onChangeText={(value) => {
                                        setDocument(value);
                                        setCustomerPage(undefined);
                                        setCustomerSearchError('');
                                    }}
                                    placeholder="CPF/CNPJ, nome ou código"
                                    placeholderTextColor={colors.textSecondary}
                                    editable={!searchingCustomer}
                                    onSubmitEditing={() => findCustomer()}
                                    returnKeyType="search"
                                    maxLength={60}
                                    style={styles.input}
                                    testID="quote-customer-search"
                                />
                            </View>
                            <Pressable
                                accessibilityRole="button"
                                accessibilityLabel="Buscar cliente"
                                disabled={searchingCustomer}
                                onPress={() => findCustomer()}
                                style={[styles.searchButton, searchingCustomer && styles.disabledButton]}
                                testID="quote-search-customer"
                            >
                                {searchingCustomer ? (
                                    <ActivityIndicator color={colors.surface} />
                                ) : (
                                    <Icon name="search" size={23} color={colors.surface} />
                                )}
                            </Pressable>
                        </View>

                        <FlatList
                            data={customerPage?.content ?? []}
                            keyExtractor={(result) => `${result.id}-${result.codigo}-${result.loja}`}
                            keyboardShouldPersistTaps="handled"
                            nestedScrollEnabled
                            showsVerticalScrollIndicator
                            style={styles.modalResults}
                            contentContainerStyle={styles.modalResultsContent}
                            ListEmptyComponent={
                                <Text
                                    style={
                                        customerSearchError ? styles.modalErrorText : styles.modalEmptyText
                                    }
                                >
                                    {customerSearchError ||
                                        (customerPage
                                            ? 'Nenhum cliente encontrado.'
                                            : 'Informe um CPF/CNPJ completo, nome ou código para pesquisar.')}
                                </Text>
                            }
                            renderItem={({ item: result }) => (
                                <Pressable
                                    accessibilityRole="button"
                                    accessibilityLabel={`Selecionar ${result.nome}, loja ${result.loja}`}
                                    onPress={() => {
                                        setCustomer(result);
                                        setCustomerPage(undefined);
                                        setCustomerModalVisible(false);
                                        setCustomerSearchError('');
                                        setError('');
                                    }}
                                    style={styles.customerResult}
                                    testID={`quote-customer-${result.codigo}-${result.loja}`}
                                >
                                    <View style={styles.customerAvatar}>
                                        <Text style={styles.customerAvatarText}>
                                            {customerInitials(result.nome)}
                                        </Text>
                                    </View>
                                    <View style={styles.resultText}>
                                        <Text style={styles.customerName}>{result.nome}</Text>
                                        <Text style={styles.secondaryText}>
                                            {result.nomeFantasia || result.codigo} · Loja {result.loja}
                                        </Text>
                                        <Text style={styles.secondaryText}>{result.cgc}</Text>
                                    </View>
                                    <Icon name="chevron-right" size={21} color={colors.textSecondary} />
                                </Pressable>
                            )}
                        />

                        {customerPage && customerPage.totalElements > 0 ? (
                            <View style={styles.pagination}>
                                <Text style={styles.paginationText}>
                                    {customerPage.totalElements} cliente(s) · Página {customerPage.page + 1} de {customerPage.totalPages}
                                </Text>
                                {customerPage.totalPages > 1 ? (
                                    <View style={styles.paginationActions}>
                                        <Pressable
                                            accessibilityRole="button"
                                            accessibilityLabel="Página anterior de clientes"
                                            disabled={!customerPage.hasPrevious || searchingCustomer}
                                            onPress={() => findCustomer(customerPage.page - 1)}
                                            style={[
                                                styles.pageButton,
                                                (!customerPage.hasPrevious || searchingCustomer) && styles.disabledPageButton,
                                            ]}
                                        >
                                            <Text style={styles.pageButtonText}>Anterior</Text>
                                        </Pressable>
                                        <Pressable
                                            accessibilityRole="button"
                                            accessibilityLabel="Próxima página de clientes"
                                            disabled={!customerPage.hasNext || searchingCustomer}
                                            onPress={() => findCustomer(customerPage.page + 1)}
                                            style={[
                                                styles.pageButton,
                                                (!customerPage.hasNext || searchingCustomer) && styles.disabledPageButton,
                                            ]}
                                        >
                                            <Text style={styles.pageButtonText}>Próxima</Text>
                                        </Pressable>
                                    </View>
                                ) : null}
                            </View>
                        ) : null}
                    </View>
                </View>
            </Modal>
            <Modal
                visible={productModalVisible}
                transparent
                animationType="slide"
                onRequestClose={() => {
                    setProductModalVisible(false);
                    setProductSearchError('');
                }}
                statusBarTranslucent
            >
                <View style={[styles.modalOverlay, !isWide && styles.mobileModalOverlay]}>
                    <View
                        style={[
                            styles.modalCard,
                            { height: Math.max(300, Math.min(viewportHeight - (isWide ? 32 : 12), 820)) },
                            !isWide && styles.mobileModalCard,
                            isWide && styles.wideModalCard,
                        ]}
                        testID="quote-product-modal"
                    >
                        <View style={styles.modalHeader}>
                            <View style={styles.modalTitleGroup}>
                                <Text style={styles.modalTitle}>Catálogo de produtos</Text>
                                <Text style={styles.modalSubtitle}>
                                    Preços, referência e estoque por filial/armazém
                                </Text>
                            </View>
                            <Pressable
                                accessibilityRole="button"
                                accessibilityLabel="Fechar busca de produtos"
                                onPress={() => {
                                    setProductModalVisible(false);
                                    setProductSearchError('');
                                }}
                                style={styles.modalCloseButton}
                                testID="quote-close-product-modal"
                            >
                                <Icon name="close" size={23} color={colors.text} />
                            </Pressable>
                        </View>

                        <View style={styles.modalSearchRow}>
                            <View style={styles.searchField}>
                                <Icon name="search" size={19} color={colors.textSecondary} />
                                <TextInput
                                    accessibilityLabel="Código, referência, barras ou descrição do produto"
                                    value={productSearch}
                                    onChangeText={(value) => {
                                        setProductSearch(value);
                                        setProductPage(undefined);
                                        setProductSearchError('');
                                    }}
                                    placeholder="Código, referência, barras ou descrição"
                                    placeholderTextColor={colors.textSecondary}
                                    editable={!searchingProducts}
                                    onSubmitEditing={() => findProducts()}
                                    returnKeyType="search"
                                    style={styles.input}
                                    testID="quote-product-search"
                                />
                            </View>
                            <Pressable
                                accessibilityRole="button"
                                accessibilityLabel="Buscar produtos"
                                disabled={searchingProducts}
                                onPress={() => findProducts()}
                                style={[styles.searchButton, searchingProducts && styles.disabledButton]}
                                testID="quote-search-products"
                            >
                                {searchingProducts ? (
                                    <ActivityIndicator color={colors.surface} />
                                ) : (
                                    <Icon name="search" size={23} color={colors.surface} />
                                )}
                            </Pressable>
                        </View>

                        <Text style={styles.modalPriceNote}>
                            A tabela 1 é usada no orçamento; os demais preços são informativos.
                        </Text>
                        <FlatList
                            data={productPage?.content ?? []}
                            keyExtractor={(product) => product.codigo}
                            keyboardShouldPersistTaps="handled"
                            nestedScrollEnabled
                            showsVerticalScrollIndicator
                            style={styles.modalResults}
                            contentContainerStyle={styles.modalResultsContent}
                            ListEmptyComponent={
                                <Text style={productSearchError ? styles.modalErrorText : styles.modalEmptyText}>
                                    {productSearchError ||
                                        (productPage
                                            ? 'Nenhum produto encontrado.'
                                            : 'Pesquise por código, referência, código de barras ou descrição.')}
                                </Text>
                            }
                            renderItem={({ item: product }) => {
                                const quoteLine = lines.find(
                                    (line) => line.product.codigo === product.codigo,
                                );
                                const prices: Array<{ label: string; value: number | undefined; primary?: boolean }> = [
                                    { label: 'Tabela 1', value: product.preco, primary: true },
                                    { label: 'Saldão', value: product.precoSaldao },
                                    { label: 'À vista', value: product.precoAvista },
                                    { label: 'Promocional', value: product.precoPromocional },
                                ].filter((price) => typeof price.value === 'number' && price.value > 0);
                                const stockSummary = [
                                    { label: 'Loja', value: product.estoqueLoja },
                                    { label: 'Galpão', value: product.estoqueGalpao },
                                    { label: 'C. Massafra', value: product.estoqueCMassafra },
                                ];
                                const expanded = expandedProductCode === product.codigo;

                                return (
                                    <View
                                        style={styles.modalProductCard}
                                        testID={`quote-product-${product.codigo}`}
                                    >
                                        <View style={styles.modalProductHeader}>
                                            <View style={styles.quoteProductThumb}>
                                                <ProductImage
                                                    productCode={product.codigo}
                                                    productName={product.descricao}
                                                    testID={`quote-product-image-${product.codigo}`}
                                                />
                                            </View>
                                            <View style={styles.resultText}>
                                                <Text style={styles.modalProductName}>{product.descricao}</Text>
                                                <Text style={styles.secondaryText}>
                                                    Código {product.codigo} · Unidade {getProductUnit(product)}
                                                    {getSaleLotDescription(product)}
                                                </Text>
                                            </View>
                                            <Pressable
                                                accessibilityRole="button"
                                                accessibilityLabel={
                                                    quoteLine
                                                        ? `Adicionar mais ${product.descricao}. Quantidade no orçamento: ${quantity.format(quoteLine.quantity)}`
                                                        : `Adicionar ${product.descricao}`
                                                }
                                                onPress={() => addProduct(product)}
                                                style={[
                                                    styles.modalAddButton,
                                                    quoteLine && styles.modalAddButtonAdded,
                                                ]}
                                                testID={`quote-add-product-${product.codigo}`}
                                            >
                                                <Icon
                                                    name={quoteLine ? 'check' : 'add'}
                                                    size={20}
                                                    color={colors.surface}
                                                />
                                                {quoteLine ? (
                                                    <Text style={styles.modalAddButtonText}>
                                                        {quantity.format(quoteLine.quantity)}
                                                    </Text>
                                                ) : null}
                                            </Pressable>
                                        </View>
                                        <Text style={styles.modalProductDetails}>
                                            {[
                                                product.referencia && `Ref. ${product.referencia}`,
                                                product.marca && `Marca ${product.marca}`,
                                                product.codigoBarras && `EAN ${product.codigoBarras}`,
                                                product.curva && `Curva ${product.curva}`,
                                            ]
                                                .filter(Boolean)
                                                .join(' · ') || 'Sem referência complementar'}
                                        </Text>

                                        <View style={styles.productPriceGrid}>
                                            {prices.map((price) => (
                                                <View
                                                    key={price.label}
                                                    style={[
                                                        styles.productPriceCell,
                                                        price.primary && styles.primaryProductPriceCell,
                                                    ]}
                                                >
                                                    <Text style={styles.productPriceLabel}>{price.label}</Text>
                                                    <Text
                                                        style={[
                                                            styles.productPriceValue,
                                                            price.primary && styles.primaryProductPriceValue,
                                                        ]}
                                                    >
                                                        {currency.format(price.value ?? 0)}
                                                    </Text>
                                                </View>
                                            ))}
                                        </View>

                                        <View style={styles.stockSummary}>
                                            {stockSummary.map(({ label, value }) => {
                                                const unavailable = isStockUnavailable(value);
                                                return (
                                                    <View
                                                        key={label}
                                                        style={[
                                                            styles.stockSummaryItem,
                                                            unavailable && styles.stockSummaryItemUnavailable,
                                                        ]}
                                                    >
                                                        <Text style={styles.stockSummaryLabel}>{label}</Text>
                                                        <Text
                                                            style={[
                                                                styles.stockSummaryValue,
                                                                unavailable && styles.stockSummaryValueUnavailable,
                                                            ]}
                                                        >
                                                            {quantity.format(value ?? 0)}
                                                        </Text>
                                                    </View>
                                                );
                                            })}
                                        </View>

                                        <Pressable
                                            accessibilityRole="button"
                                            accessibilityLabel={`${expanded ? 'Ocultar' : 'Ver'} estoque detalhado de ${product.descricao}`}
                                            onPress={() =>
                                                setExpandedProductCode(expanded ? undefined : product.codigo)
                                            }
                                            style={styles.stockDetailsButton}
                                            testID={`quote-stock-toggle-${product.codigo}`}
                                        >
                                            <Text style={styles.stockDetailsButtonText}>
                                                {expanded ? 'Ocultar estoque por local' : 'Ver estoque por local'}
                                            </Text>
                                            <Icon
                                                name={expanded ? 'expand-less' : 'expand-more'}
                                                size={20}
                                                color={colors.primary}
                                            />
                                        </Pressable>
                                        {expanded ? (
                                            <View style={styles.stockDetails}>
                                                {product.estoques?.length ? (
                                                    product.estoques.map((stock, index) => (
                                                        <View
                                                            key={`${stock.empresa}-${stock.armazem}-${index}`}
                                                            style={styles.stockDetailRow}
                                                        >
                                                            <Text style={styles.stockDetailLocation}>
                                                                Filial {stock.empresa} · Armazém {stock.armazem}
                                                            </Text>
                                                            <Text style={styles.stockDetailValue}>
                                                                Físico {quantity.format(stock.fisico)} · Reservado{' '}
                                                                {quantity.format(stock.reservado)} · Disponível{' '}
                                                                {quantity.format(stock.disponivel)}
                                                            </Text>
                                                        </View>
                                                    ))
                                                ) : (
                                                    <Text style={styles.modalEmptyText}>
                                                        Nenhum saldo detalhado disponível.
                                                    </Text>
                                                )}
                                            </View>
                                        ) : null}
                                    </View>
                                );
                            }}
                        />

                        {productPage && productPage.totalElements > 0 ? (
                            <View style={styles.pagination}>
                                <Text style={styles.paginationText}>
                                    {productPage.totalElements} produto(s) · Página {productPage.page + 1} de {productPage.totalPages}
                                </Text>
                                {productPage.totalPages > 1 ? (
                                    <View style={styles.paginationActions}>
                                        <Pressable
                                            accessibilityRole="button"
                                            accessibilityLabel="Página anterior de produtos"
                                            disabled={!productPage.hasPrevious || searchingProducts}
                                            onPress={() => findProducts(productPage.page - 1)}
                                            style={[
                                                styles.pageButton,
                                                (!productPage.hasPrevious || searchingProducts) && styles.disabledPageButton,
                                            ]}
                                        >
                                            <Text style={styles.pageButtonText}>Anterior</Text>
                                        </Pressable>
                                        <Pressable
                                            accessibilityRole="button"
                                            accessibilityLabel="Próxima página de produtos"
                                            disabled={!productPage.hasNext || searchingProducts}
                                            onPress={() => findProducts(productPage.page + 1)}
                                            style={[
                                                styles.pageButton,
                                                (!productPage.hasNext || searchingProducts) && styles.disabledPageButton,
                                            ]}
                                        >
                                            <Text style={styles.pageButtonText}>Próxima</Text>
                                        </Pressable>
                                    </View>
                                ) : null}
                            </View>
                        ) : null}
                        {lines.length > 0 ? (
                            <View style={styles.productModalFooter}>
                                <View style={styles.productModalFooterText}>
                                    <Text style={styles.productModalFooterCount}>
                                        {lines.length} {lines.length === 1 ? 'produto' : 'produtos'} no orçamento
                                    </Text>
                                    <Text style={styles.productModalFooterTotal}>
                                        {currency.format(total)}
                                    </Text>
                                </View>
                                <Pressable
                                    accessibilityRole="button"
                                    accessibilityLabel="Concluir seleção de produtos"
                                    onPress={() => {
                                        setProductModalVisible(false);
                                        setProductSearchError('');
                                    }}
                                    style={styles.productModalDoneButton}
                                >
                                    <Text style={styles.productModalDoneText}>Concluir</Text>
                                    <Icon name="arrow-forward" size={17} color={colors.surface} />
                                </Pressable>
                            </View>
                        ) : null}
                    </View>
                </View>
            </Modal>
            <StatusBar
                barStyle={
                    customerModalVisible || productModalVisible ? 'dark-content' : 'light-content'
                }
            />
        </View>
    );
}
