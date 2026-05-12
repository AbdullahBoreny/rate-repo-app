import { FlatList, View } from 'react-native';
import RepositoryItem from './RepositoryItem';
import '../AppBar';
import { Text } from 'react-native';
import useRepositories from '../../hooks/useRepositories';

import '../AppBar/AppBarTab';


const ItemSeparator = () => <View style={{ height: 10 }} />;

const RepositoryList = () => {
    const { repositoryNodes, error, loading } = useRepositories();
    if (loading) return <Text>loading</Text>;
    return (

        <FlatList
            data={repositoryNodes}
            ItemSeparatorComponent={ItemSeparator}
            renderItem={({ item }) =>
                <RepositoryItem
                    uri={item.ownerAvatarUrl}
                    fullName={item.fullName}
                    description={item.description}
                    language={item.language}
                    stars={item.stargazersCount}
                    forks={item.forksCount}
                    reviews={item.reviewCount}
                    rating={item.ratingAverage}

                />
            }
        />


    );
};

export default RepositoryList;