import 'expo-constants';
import * as yup from 'yup';

import { Text, TextInput, Pressable, View, StyleSheet, Platform } from 'react-native';
import { useFormik } from 'formik';
import useSignIn from '../hooks/useSignIn';
import { useNavigate } from "react-router";

import theme from '../theme';
const styles = StyleSheet.create({

    input: {
        fontFamily: theme.fonts.main,
        borderWidth: 1,
        paddingLeft: 10,
        paddingTop: 5,
        paddingBottom: 5,

        borderRadius: 5,
        width: 250,
        marginBottom: 5,

        invalid: {
            borderColor: 'red',

        },

    },

    container: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        paddingTop: 10,

    },
    sign: {
        paddingLeft: 0,
        color: Platform.select({
            android: 'white',
            ios: 'blue',
            default: 'black',
        }),

        backgroundColor: '#1DA1F2',
        borderWidth: 0,

        textAlign: 'center',

    }

});
const validationSchema = yup.object().shape({
    username: yup
        .string()

        .required('Username is required'),
    password: yup
        .string()

        .required('Password is required'),
});
const initialValues = {
    username: '',
    password: ''
};

const SignIn = () => {
    let navigate = useNavigate();
    const [signIn] = useSignIn();
    const onSubmit = async (values) => {
        const username = (values.username);
        const password = (values.password);

        try {
            const data = await signIn({ username, password });
            if (data) {
                navigate("/");
            }
            console.log(data);
        } catch (error) {
            console.log(error);
        }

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
                style={formik.errors.username && formik.touched.username ? [styles.input.invalid, styles.input] : styles.input}
                placeholder="Username"
                value={formik.values.username}
                onChangeText={formik.handleChange('username')}
            />
            {formik.touched.username && formik.errors.username && (
                <Text style={{ color: 'red' }}>{formik.errors.username}</Text>
            )}
            <TextInput
                style={formik.errors.password && formik.touched.password ? [styles.input.invalid, styles.input] : styles.input}
                placeholder="Password"
                value={formik.values.password}
                onChangeText={formik.handleChange('password')}
            />
            {formik.touched.password && formik.errors.password && (
                <Text style={{ color: 'red' }}>{formik.errors.password}</Text>

            )}

            <Pressable onPress={formik.handleSubmit}>
                <Text
                    style={[styles.input, styles.sign]}>Sign In</Text>
            </Pressable>
        </View>
    );
};



export default SignIn;