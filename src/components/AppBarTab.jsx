import { View, Pressable, StyleSheet } from 'react-native';
import Text from './Text';
import Constants from 'expo-constants';
import theme from '../theme';

const styles = StyleSheet.create({
    container: {
        paddingTop: Constants.statusBarHeight,
        backgroundColor: theme.colors.textSecondary
    },

});

const AppBarTab = () => {
    const onPressFunction = () => {
        alert('hi');
    };
    return (
        <View style={styles.container}>

            <Pressable backgroundColor={styles.backgroundColor} 
            onPress={onPressFunction}>
                <Text
                fontWeight='bold'
                    color='buttonPrimary'
                    fontSize='subheading'>Repositories</Text>
            </Pressable>

        </View>
    );
};

export default AppBarTab;