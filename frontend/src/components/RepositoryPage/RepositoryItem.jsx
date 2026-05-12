import { View, StyleSheet, Image, Text as NativeText } from 'react-native';
import theme from '../../theme';
import Text from '../Text';
import { RepoInfo } from './RepoInfo';
import { LanguageComponent } from './LanguageComponent';
const styles = StyleSheet.create({

    text: {
        color: theme.colors.primary,
        fontSize: theme.fontSizes
    },
    repoContainer: {

        boxShadow: "rgba(0, 0, 0, 0.16) 0px 1px 4px",
        paddingLeft: 10,
        marginBottom: 10,

    },



    tinyLogo: {
        borderRadius: 10,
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
    },
    description: {
        maxWidth: 10
    }

});

export default function RepositoryItem(props) {

    return (
        <View style={styles.repoContainer} >
            <View style={styles.authorImage}>
                <Image
                    style={styles.tinyLogo}
                    source={{
                        uri: props.uri,
                    }}
                />
                <View style={{ display: 'flex', }}>
                    <Text
                        fontSize='subheading'
                        fontWeight='bold'
                        color='primary'>{props.fullName}</Text>
                    <Text fontSize='body' color='textSecondary'>{props.description}</Text>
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