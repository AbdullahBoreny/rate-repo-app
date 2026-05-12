import { useEffect, useState } from "react";
import { useQuery } from '@apollo/client/react';
import { GET_REPOSITORIES } from "../graphql/queries";

export default function useRepositories() {
    const { data, error, loading } = useQuery(GET_REPOSITORIES,
        {
            fetchPolicy: "network-only",
           


        }
    );
    console.log(data);
    const repositoryNodes = data ?
        data.repositories.edges.map(edge => edge.node)
        : [];
    return { repositoryNodes, error, loading };
}