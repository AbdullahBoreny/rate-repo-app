import { View, StyleSheet, Image, Text as NativeText } from 'react-native';
import theme from '../theme';
import Text from '../components/Text';
import { RepoInfo } from './RepoInfo';
import {LanguageComponent} from './LanguageComponent';
const styles = StyleSheet.create({

    text: {
        color: theme.colors.primary,
        fontSize: theme.fontSizes
    },

    blueText: {
        color: 'lightblue',
    },
    bigText: {
        fontSize: 24,
        fontWeight: '700',
    },
    tinyLogo: {
        width: 50,
        height: 50,
    },
    logo: {
        width: 66,
        height: 58,
    },

});

export default function RepositoryItem(props) {

    return (
        <View style={styles.repoContainer} >
            <Text
                fontSize='subheading'
                fontWeight='bold'
                color='primary' > {props.fullName}</Text>
            <Text color='textSecondary' style={styles.blueText} > {props.description}</Text>
            <LanguageComponent language={props.language} />
            <RepoInfo
                reviews={props.reviews}
                rating={props.rating}
                forks={props.forks} stars={props.stars} />

        </View>

    );
};;