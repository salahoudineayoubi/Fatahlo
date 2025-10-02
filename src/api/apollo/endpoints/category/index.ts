import { gql } from "@apollo/client"

export const GET_CATEGORIES = gql`
  query GetCategories {
    categories {
      _id
      name
      image
      subcategories {
        _id
        name
      }
    }
  }
`

export const GET_CATEGORY = gql`
  query GetCategory($id: ID!) {
    category(id: $id) {
      _id
      name
      image
      subcategories {
        _id
        name
      }
    }
  }
`

export const CREATE_CATEGORY = gql`
  mutation CreateCategory($name: String!, $image: String) {
    createCategory(name: $name, image: $image) {
      _id
      name
      image
      subcategories {
        _id
        name
      }
    }
  }
`

export const UPDATE_CATEGORY = gql`
  mutation UpdateCategory($id: ID!, $name: String, $image: String) {
    updateCategory(id: $id, name: $name, image: $image) {
      _id
      name
      image
      subcategories {
        _id
        name
      }
    }
  }
`

export const DELETE_CATEGORY = gql`
  mutation DeleteCategory($id: ID!) {
    deleteCategory(id: $id)
  }
`

export const CREATE_SUBCATEGORY = gql`
  mutation CreateSubcategory($categoryId: ID!, $name: String!) {
    createSubcategory(categoryId: $categoryId, name: $name) {
      _id
      name
      image
      subcategories {
        _id
        name
      }
    }
  }
`

export const UPDATE_SUBCATEGORY = gql`
  mutation UpdateSubcategory($id: ID!, $name: String!) {
    updateSubcategory(id: $id, name: $name) {
      _id
      name
      image
      subcategories {
        _id
        name
      }
    }
  }
`

export const DELETE_SUBCATEGORY = gql`
  mutation DeleteSubcategory($id: ID!) {
    deleteSubcategory(id: $id)
  }
`