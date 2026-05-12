import Constants from 'expo-constants';
import * as yup from 'yup';

import { Text, TextInput, Pressable, View, StyleSheet } from 'react-native';
import { useFormik } from 'formik';
import theme from '../theme';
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
const validationSchema = yup.object().shape({
    username: yup
        .string()

        .required('Username is required'),
    password: yup
        .number()
       
        .required('Password is required'),
});
const initialValues = {
    username: '',
    password: ''
};

const SignIn = () => {
    const onSubmit = values => {
        const username = (values.username);
        const password = (values.password);
        console.log(username, password);
    };
    const formik = useFormik({
        initialValues,
        validationSchema,
        onSubmit

    });

    return (
        <View style={styles.container} >
            <TextInput
                onBlur={formik.handleBlur('username')}
                style={styles.input}
                placeholder="Username"
                value={formik.values.username}
                onChangeText={formik.handleChange('username')}
            />
            {formik.touched.username && formik.errors.username && (
                <Text style={{ color: 'red' }}>{formik.errors.username}</Text>
            )}
            <TextInput
                style={styles.input}
                placeholder="Password"
                value={formik.values.password}
                onChangeText={formik.handleChange('password')}
            />
            {formik.touched.password && formik.errors.password && (
                <Text style={{ color: 'red' }}>{formik.errors.password}</Text>

            )}

            <Pressable onPress={formik.handleSubmit}>
                <Text
                    style={styles.sign}>Sign In</Text>
            </Pressable>
        </View>
    );
};



export default SignIn;