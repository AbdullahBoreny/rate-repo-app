import { useMutation, useApolloClient } from '@apollo/client/react';
import { AUTHENTICATE_USER } from '../graphql/mutations';
import useAuthStorage from '../hooks/useAuthStorage';


const useSignIn = () => {
    const authStorage = useAuthStorage();
    const apolloClient = useApolloClient();
    const [authenticate, result] = useMutation(AUTHENTICATE_USER);

    const signIn = async ({ username, password }) => {
        try {
            const credentials = { username: username, password: password };
            const { data } = await authenticate({ variables: { credentials } });
            await authStorage.setAccessToken(data.authenticate.accessToken);
            apolloClient.resetStore();

            console.log(await authStorage.getAccessToken());
            return data;

        } catch (error) {
            console.error(error);
        }

    };

    return [signIn, result];
};
export default useSignIn;