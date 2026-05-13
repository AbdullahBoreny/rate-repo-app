import { View, StyleSheet } from 'react-native';
import Text from '../Text';
import theme from '../../theme';

const styles = StyleSheet.create({
    container: {
        display: 'flex',
        padding: 15,
        fontSize: theme.fontSizes.body,
        fontWeight: theme.fontWeights.bold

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