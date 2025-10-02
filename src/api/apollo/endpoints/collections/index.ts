
import { gql } from "@apollo/client"
export const GET_COLLECTIONS = gql`
  query GetCollections {
    collections {
      id
      name
      description
      image
    }
  }
`
export const CREATE_COLLECTION = gql`
  mutation CreateCollection($name: String!, $description: String) {
    createCollection(name: $name, description: $description) {
      id
      name
      description
      image
    }
  }
`
export const UPDATE_COLLECTION = gql`
  mutation UpdateCollection($id: ID!, $name: String!, $description: String) {
    updateCollection(id: $id, name: $name, description: $description) {
      id
      name
      description
      image
    }
  }
`

export const DELETE_COLLECTION = gql`
  mutation DeleteCollection($id: ID!) {
    deleteCollection(id: $id)
  }
`