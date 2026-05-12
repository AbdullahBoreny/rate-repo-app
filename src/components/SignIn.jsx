import Constants from 'expo-constants';

import { Text, TextInput, Pressable, View, StyleSheet } from 'react-native';
import { useFormik } from 'formik';
import theme from '../theme';
const initialValues = {
    email: '',
    password: ''
};
const styles = StyleSheet.create({
    input: {
        borderWidth: 1,
        paddingLeft: 10,
        paddingTop: 3,
        paddingBottom: 3,
        marginLeft: 10,
        borderRadius: 5,
        width: 250,
        marginBottom: 5,


    },
    container: {
        paddingTop: 10,

    },
    sign: {
        color: 'white',
        backgroundColor: '#1DA1F2',
        marginLeft: 10,
        width: 100,
        paddingTop: 10,

        borderRadius: 5,
        textAlign: 'center'
    }
});
const SignIn = () => {
    const onSubmit = values => {
        const email = (values.email);
        const password = (values.password);
        console.log(email, password);
    };
    const formik = useFormik({
        initialValues,
        onSubmit

    });

    return (
        <View style={styles.container} >
            <TextInput
                style={styles.input}
                placeholder="Email"
                value={formik.values.email}
                onChangeText={formik.handleChange('email')}
            />
            <TextInput
                style={styles.input}
                placeholder="Password"
                value={formik.values.password}
                onChangeText={formik.handleChange('password')}
            />


            <Pressable onPress={formik.handleSubmit}>
                <Text
                    style={styles.sign}>Sign In</Text>
            </Pressable>
        </View>
    );
};



export default SignIn;