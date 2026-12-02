import { ModalProps, Modal, SafeAreaView, ActivityIndicator } from 'react-native';
import { colors } from '../../../theme/colors';

export function Loading(properties: ModalProps) {
    return (
        <Modal {...properties} animationType="fade">
            <SafeAreaView
                style={{
                    flex: 1,
                    backgroundColor: colors.primary,
                    justifyContent: 'center',
                    alignItems: 'center',
                }}
            >
                <ActivityIndicator size={128} color={colors.accentLight} />
            </SafeAreaView>
        </Modal>
    );
}

export function AlternateLoading(properties: ModalProps) {
    return (
        <Modal {...properties} transparent={true} animationType="fade">
            <SafeAreaView
                style={{
                    flex: 1,
                    justifyContent: 'center',
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                }}
            >
                <ActivityIndicator size={128} color="white" />
            </SafeAreaView>
        </Modal>
    );
}
