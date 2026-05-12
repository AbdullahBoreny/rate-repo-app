import { FlatList, View } from 'react-native';
import RepositoryItem from './RepositoryItem';
import '../AppBar/AppBar';
import { useState, useEffect } from 'react';


import '../AppBar/AppBarTab';
import repositories from '../../data/repo';

const ItemSeparator = () => <View style={{ height: 10 }} />;

const RepositoryList = () => {
    const [repositories, setRepositories] = useState();

    const fetchRepositories = async () => {
        // Replace the IP address part with your own IP address!
        //  http://172.26.183.222:5000/api/repositories
        const response = await fetch('http://172.26.183.222:5000/api/repositories');
        const json = await response.json();

        console.log(json);

        setRepositories(json);
    };

    useEffect(() => {
        fetchRepositories();
    }, []);

    // Get the nodes from the edges array
    const repositoryNodes = repositories ?
        repositories.edges.map(edge => edge.node)
        : [];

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