import { gql } from "@apollo/client";

export const GET_CJ_CATEGORIES = gql`
  query GetCJCategories {
    cjCategories {
      categoryFirstName
      categoryFirstList {
        categorySecondName
        categorySecondList {
          categoryId
          categoryName
        }
      }
    }
  }
`;