import { useState } from 'react';
import { Image, StyleSheet } from 'react-native';

const PRODUCT_IMAGE_BASE_URL =
    'http://192.168.2.247:9090/javax.faces.resource/upload/produtos';
const FALLBACK_IMAGE = require('../../assets/massafra-mark.png');

interface ProductImageProperties {
    productCode: string;
    productName: string;
    testID?: string;
}

export default function ProductImage({
    productCode,
    productName,
    testID,
}: ProductImageProperties) {
    const [failedProductCode, setFailedProductCode] = useState<string>();
    const normalizedCode = productCode.trim();
    const imageFailed = failedProductCode === normalizedCode;
    const source =
        !normalizedCode || imageFailed
            ? FALLBACK_IMAGE
            : {
                  uri: `${PRODUCT_IMAGE_BASE_URL}/${encodeURIComponent(normalizedCode)}.jpg.xhtml?ln=images`,
              };

    return (
        <Image
            accessibilityLabel={`Imagem de ${productName}`}
            onError={() => setFailedProductCode(normalizedCode)}
            resizeMode="contain"
            source={source}
            style={styles.image}
            testID={testID}
        />
    );
}

const styles = StyleSheet.create({
    image: {
        width: '100%',
        height: '100%',
        borderRadius: 12,
    },
});
