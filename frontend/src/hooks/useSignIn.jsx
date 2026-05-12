import { useMutation } from '@apollo/client/react';
import { AUTHENTICATE_USER } from '../graphql/mutations';
const useSignIn = () => {
    const [authenticate] = useMutation(AUTHENTICATE_USER);
    const signIn = async ({ username, password }) => {
        console.log(typeof password);
        const credentials = { username: username, password: password };
        const data = await authenticate({ variables: { credentials } });
        return data;
    };

    return [signIn];
};
export default useSignIn;