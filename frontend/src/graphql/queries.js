import { gql } from '@apollo/client';

export const GET_REPOSITORIES = gql`
  query  {
  repositories {
    edges {
      node {
        id
        url
        ownerAvatarUrl
        description
        fullName
        language
        stargazersCount
        forksCount
        reviewCount
        ratingAverage
      }
    }
  }
}

`;

export const CURRENT_USER = gql`
query getCurrentUser {
  me {
    id
    username
  }
}

`;