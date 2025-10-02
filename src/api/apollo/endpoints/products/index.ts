import { gql } from "@apollo/client"


export const CREATE_PRODUCT = gql`
  mutation CreateProduct(
    $title: String!
    $description: String
    $price: Float
    $comparePrice: Float
    $taxed: Boolean
    $cost: Float
    $stock: StockInput
    $images: [String]
    $category: String
    $variants: [VariantInput]
    $collections: [ID]
  ) {
    createProduct(
      title: $title
      description: $description
      price: $price
      comparePrice: $comparePrice
      taxed: $taxed
      cost: $cost
      stock: $stock
      images: $images
      category: $category
      variants: $variants
      collections: $collections
    ) {
      _id
      title
      description
      price
      comparePrice
      taxed
      cost
      stock {
        trackQty
        qty
        allowOutOfStock
        hasSku
        sku
      }
      images
      category
      variants {
        name
        value
      }
      collections {
        _id
        name
      }
    }
  }
`

export const GET_PRODUCTS = gql`
  query GetProducts {
    products {
      _id
      title
      description
      price
      comparePrice
      taxed
      cost
      stock {
        trackQty
        qty
        allowOutOfStock
        hasSku
        sku
      }
      images
      category
      variants {
        name
        value
      }
      collections {
        _id
        name
      }
    }
  }
`

export const UPDATE_PRODUCT = gql`
  mutation UpdateProduct(
    $id: ID!
    $title: String
    $description: String
    $price: Float
    $comparePrice: Float
    $taxed: Boolean
    $cost: Float
    $stock: StockInput
    $images: [String]
    $category: String
    $variants: [VariantInput]
    $collections: [ID]
  ) {
    updateProduct(
      id: $id
      title: $title
      description: $description
      price: $price
      comparePrice: $comparePrice
      taxed: $taxed
      cost: $cost
      stock: $stock
      images: $images
      category: $category
      variants: $variants
      collections: $collections
    ) {
      _id
      title
      description
      price
      comparePrice
      taxed
      cost
      stock {
        trackQty
        qty
        allowOutOfStock
        hasSku
        sku
      }
      images
      category
      variants {
        name
        value
      }
      collections {
        _id
        name
      }
    }
  }
`

export const DELETE_PRODUCT = gql`
  mutation DeleteProduct($id: ID!) {
    deleteProduct(id: $id)
  }
`

// 68de2805ee04b0bbaa1eb156 est la valeur de la propriété _id d'un produit.
// C'est l'identifiant unique (MongoDB ObjectId) généré automatiquement pour chaque produit dans la base de données.
// Il sert à identifier, modifier ou supprimer un produit de façon unique.