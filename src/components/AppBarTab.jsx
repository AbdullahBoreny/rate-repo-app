import { View, StyleSheet } from 'react-native';
import Text from './Text';
import theme from '../theme';

const styles = StyleSheet.create({
    container: {
        display: 'flex',
        backgroundColor: theme.colors.textSecondary,
        padding: 10,


    },
});

const AppBarTab = ({ title }) => {
    return (
        <View style={styles.container}>
            <Text
                fontWeight="bold"
                color="buttonPrimary"
                fontSize="subheading"
            >
                {title}
            </Text>
        </View>
    );
};

export default AppBarTab;