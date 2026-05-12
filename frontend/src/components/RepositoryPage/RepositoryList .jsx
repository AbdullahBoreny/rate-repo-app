import { FlatList, View } from 'react-native';
import RepositoryItem from './RepositoryItem';
import '../AppBar/AppBar';

import '../AppBar/AppBarTab';
import repositories from '../../data/repo';

const ItemSeparator = () => <View style={{ height: 10 }} />;

const RepositoryList = () => {
    return (

        <FlatList
            data={repositories}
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