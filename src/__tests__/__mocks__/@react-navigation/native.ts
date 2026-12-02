export const useNavigation = () => ({
  navigate: () => {},
  goBack: () => {},
  canGoBack: () => false,
  addListener: () => () => {},
});
export const useRoute = () => ({});
export const NavigationContainer = ({ children }: any) => children;
export const createNavigatorFactory = () => () => null;
