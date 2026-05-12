import Constants from 'expo-constants';

import { View, StyleSheet, Pressable, ScrollView } from 'react-native';
import { Link } from 'react-router-native';
import AppBarTab from './AppBarTab';
import theme from '../../theme';

const styles = StyleSheet.create({
    container: {
        display: 'flex',
        paddingTop: Constants.statusBarHeight,
        flexDirection: 'row',
        textAlign:'center',
      
        backgroundColor:theme.colors.textPrimary
    

    },
});

const AppBar = () => {
    return (
        <View style={styles.container}>
            <ScrollView horizontal>
                <Link to="/" component={Pressable}>
                    <AppBarTab title="Repositories" />
                </Link>

                <Link to="/sign" component={Pressable}>
                    <AppBarTab title="Sign In" />
                </Link>
            </ScrollView>

        </View>
    );
};

export default AppBar;