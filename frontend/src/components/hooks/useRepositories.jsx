import { useEffect, useState } from "react";
export default function useRepositories() {
    const [repositories, setRepositories] = useState();

    const fetchRepositories = async () => {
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
    return {repositoryNodes};
}