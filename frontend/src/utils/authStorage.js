import AsyncStorage from '@react-native-async-storage/async-storage';

class AuthStorage {
    constructor(namespace = 'auth') {
        this.namespace = namespace;
    }

    async getAccessToken() {
        const token = AsyncStorage.getItem(
            `${this.namespace}:token`
        );
        return token ? JSON.parse(token) : "";

    }

    async setAccessToken(accessToken) {

        await this.removeAccessToken();
        await AsyncStorage.setItem(`${this.namespace}:token`,
            JSON.stringify(accessToken)
        );
    }

    async removeAccessToken() {
        await AsyncStorage.removeItem(`${this.namespace}:token`);
    }
}

export default AuthStorage;