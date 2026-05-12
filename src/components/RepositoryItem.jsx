import { View, StyleSheet, Image, Text as NativeText } from 'react-native';
import theme from '../theme';
import Text from '../components/Text';
import { RepoInfo } from './RepoInfo';
import { LanguageComponent } from './LanguageComponent';
const styles = StyleSheet.create({

    text: {
        color: theme.colors.primary,
        fontSize: theme.fontSizes
    },
    repoContainer: {
        paddingLeft: 10,

    },

   
    bigText: {
        fontSize: 24,
        fontWeight: '700',
    },
    tinyLogo: {
        width: 50,
        height: 50,

        alignSelf: 'flex-start'
    },
    logo: {
        width: 66,
        height: 58,
    },
    authorImage: {
        paddingTop: 10,
        gap: 10,
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center'
    }

});

export default function RepositoryItem(props) {

    return (
        <View style={styles.repoContainer} >
            <View style={styles.authorImage}>
                <Image
                    style={styles.tinyLogo}
                    source={{
                        uri: 'https://reactnative.dev/img/tiny_logo.png',
                    }}
                />
                <View style={{ display: 'flex',alignItems:'flex-start',justifyContent:'flex-end' }}>
                    <Text
                        fontSize='subheading'
                        fontWeight='bold'
                        color='primary' > {props.fullName}
                    </Text>
                    <Text color='textSecondary' style={styles.blueText} > {props.description}</Text>
                    <LanguageComponent language={props.language} />

                </View>

            </View>


            <RepoInfo
                reviews={props.reviews}
                rating={props.rating}
                forks={props.forks}
                stars={props.stars} />

        </View>

    );
};;