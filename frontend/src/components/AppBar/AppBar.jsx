import Constants from 'expo-constants';

import { View, StyleSheet, Pressable, ScrollView } from 'react-native';
import { Link } from 'react-router-native';
import AppBarTab from './AppBarTab';
import Text from '../Text';

import theme from '../../theme';
import { useQuery, useApolloClient } from '@apollo/client/react';
import { CURRENT_USER } from '../../graphql/queries';
import useAuthStorage from '../../hooks/useAuthStorage';


const styles = StyleSheet.create({
    container: {
        display: 'flex',
        paddingTop: Constants.statusBarHeight,
        flexDirection: 'row',
        textAlign: 'center',

        backgroundColor: theme.colors.textPrimary


    },
    button: {
        fontWeight: theme.fontWeights.bold,
        color: theme.colors.buttonPrimary,
        fontSize: theme.fontSizes.subheading

    }
});

const AppBar = () => {
    const apolloClient = useApolloClient();
    const authStorage = useAuthStorage();
    const { data, loading } = useQuery(CURRENT_USER);
    if (loading) return <Text>loading</Text>;
    async function signOut() {

        await authStorage.removeAccessToken();
        apolloClient.resetStore();

    }
    return (

        <View style={styles.container}>
            {data.me ? <ScrollView horizontal>
                <Link to="/" component={Pressable}>
                    <AppBarTab title="Repositories" />
                </Link>
                <Pressable onPress={signOut}>
                    <AppBarTab title="Sign Out" >
                        Sign Out
                    </AppBarTab>
                </Pressable>

            </ScrollView> : <Link to="/sign" component={Pressable}>
                <AppBarTab title="Sign In" />
            </Link>}


        </View>
    );
};

export default AppBar;