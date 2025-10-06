import { gql } from "@apollo/client";

// Liste des produits CJ
export const GET_CJ_PRODUCTS = gql`
  query GetCJProducts(
    $pageNum: Int
    $pageSize: Int
    $categoryId: String
    $productName: String
    $deliveryTime: String
  ) {
    cjProducts(
      pageNum: $pageNum
      pageSize: $pageSize
      categoryId: $categoryId
      productName: $productName
      deliveryTime: $deliveryTime
    ) {
      pageNum
      pageSize
      total
      list {
        pid
        productName
        productNameEn
        productSku
        productImage
        productWeight
        productType
        productUnit
        sellPrice
        categoryId
        categoryName
        remark
        createTime
        customizationVersion
        deliveryTime
        isFreeShipping
        listedNum
        supplierName
        supplierId
      }
    }
  }
`;

// Détail d'un produit CJ
export const GET_CJ_PRODUCT_DETAIL = gql`
  query GetCJProductDetail(
    $pid: String
    $productSku: String
    $variantSku: String
    $countryCode: String
  ) {
    cjProductDetail(
      pid: $pid
      productSku: $productSku
      variantSku: $variantSku
      countryCode: $countryCode
    ) {
      pid
      productName
      productNameEn
      productSku
      productImage
      productWeight
      productUnit
      productType
      categoryId
      categoryName
      entryCode
      entryName
      entryNameEn
      materialName
      materialNameEn
      materialKey
      packingWeight
      packingName
      packingNameEn
      packingKey
      productKey
      productKeyEn
      productPro
      productProSet
      productProEn
      productProEnSet
      sellPrice
      description
      suggestSellPrice
      listedNum
      status
      supplierName
      supplierId
      customizationVersion
      customizationJson1
      customizationJson2
      customizationJson3
      customizationJson4
      variants {
        vid
        pid
        variantName
        variantNameEn
        variantSku
        variantImage
        variantStandard
        variantUnit
        variantProperty
        variantKey
        variantLength
        variantWidth
        variantHeight
        variantVolume
        variantWeight
        variantSellPrice
        variantSugSellPrice
        createTime
        combineVariants
      }
      createrTime
    }
  }
`;

// Ajouter un produit CJ à "Mes produits"
export const ADD_CJ_PRODUCT_TO_MY_PRODUCTS = gql`
  mutation AddCJProductToMyProducts($productId: String!) {
    addCJProductToMyProducts(productId: $productId) {
      code
      result
      message
      data
      requestId
      success
    }
  }
`;

// Liste de tes produits importés ("My Products")
export const GET_CJ_MY_PRODUCTS = gql`
  query GetCJMyProducts(
    $keyword: String
    $categoryId: String
    $startAt: String
    $endAt: String
    $isListed: Int
    $visible: Int
    $hasPacked: Int
    $hasVirPacked: Int
    $pageNumber: Int
    $pageSize: Int
  ) {
    cjMyProducts(
      keyword: $keyword
      categoryId: $categoryId
      startAt: $startAt
      endAt: $endAt
      isListed: $isListed
      visible: $visible
      hasPacked: $hasPacked
      hasVirPacked: $hasVirPacked
      pageNumber: $pageNumber
      pageSize: $pageSize
    ) {
      pageSize
      pageNumber
      totalRecords
      totalPages
      content {
        productId
        packWeight
        weight
        productType
        propertyKeyList
        bigImage
        nameEn
        sku
        hasPacked
        sellPrice
        discountPrice
        discountPriceRate
        defaultArea
        shopMethod
        trialFreight
        totalPrice
        listedShopNum
        vid
        areaId
        areaCountryCode
        freightDiscount
        createAt
        lengthList
        heightList
        widthList
        volumeList
        hasVirPacked
      }
    }
  }
`;

export const GET_CJ_PRODUCT_VARIANTS = gql`
  query GetCJProductVariants(
    $pid: String
    $productSku: String
    $variantSku: String
    $countryCode: String
  ) {
    cjProductVariants(
      pid: $pid
      productSku: $productSku
      variantSku: $variantSku
      countryCode: $countryCode
    ) {
      code
      result
      message
      requestId
      data {
        vid
        pid
        variantName
        variantNameEn
        variantSku
        variantImage
        variantStandard
        variantUnit
        variantProperty
        variantKey
        variantLength
        variantWidth
        variantHeight
        variantVolume
        variantWeight
        variantSellPrice
        variantSugSellPrice
        createTime
      }
    }
  }
`;
export const GET_CJ_PRODUCT_INVENTORY_BY_PID = gql`
  query GetCJProductInventoryByPid($pid: String!) {
    cjProductInventoryByPid(pid: $pid) {
      success
      code
      message
      requestId
      data {
        inventories {
          areaEn
          areaId
          countryCode
          totalInventoryNum
          cjInventoryNum
          factoryInventoryNum
          countryNameEn
        }
        variantInventories {
          vid
          inventory {
            countryCode
            totalInventory
            cjInventory
            factoryInventory
            verifiedWarehouse
          }
        }
      }
    }
  }
`;

export const GET_CJ_PRODUCT_STOCK_BY_SKU = gql`
  query GetCJProductStockBySku($sku: String!) {
    cjProductStockBySku(sku: $sku) {
      code
      result
      message
      requestId
      success
      data {
        areaEn
        areaId
        countryCode
        countryNameEn
        totalInventoryNum
        cjInventoryNum
        factoryInventoryNum
      }
    }
  }
`;



export const GET_CJ_PRODUCT_COMMENTS = gql`
  query GetCJProductComments(
    $pid: String!
    $score: Int
    $pageNum: Int
    $pageSize: Int
  ) {
    cjProductComments(
      pid: $pid
      score: $score
      pageNum: $pageNum
      pageSize: $pageSize
    ) {
      success
      code
      message
      requestId
      data {
        pageNum
        pageSize
        total
        list {
          commentId
          pid
          comment
          commentDate
          commentUser
          score
          commentUrls
          countryCode
          flagIconUrl
        }
      }
    }
  }
`;




export const CREATE_CJ_SOURCING = gql`
  mutation CreateCJSourcing(
    $thirdProductId: String
    $thirdVariantId: String
    $thirdProductSku: String
    $productName: String!
    $productImage: String!
    $productUrl: String
    $remark: String
    $price: String
  ) {
    createCJSourcing(
      thirdProductId: $thirdProductId
      thirdVariantId: $thirdVariantId
      thirdProductSku: $thirdProductSku
      productName: $productName
      productImage: $productImage
      productUrl: $productUrl
      remark: $remark
      price: $price
    ) {
      success
      code
      message
      requestId
      data {
        cjSourcingId
        result
      }
    }
  }
`;



export const QUERY_CJ_SOURCING = gql`
  query QueryCJSourcing($sourceIds: [String!]!) {
    queryCJSourcing(sourceIds: $sourceIds) {
      success
      code
      message
      requestId
      data {
        sourceId
        sourceNumber
        productId
        variantId
        shopId
        shopName
        sourceStatus
        sourceStatusStr
        cjProductId
        cjVariantSku
      }
    }
  }
`;




export const CREATE_CJ_ORDER_V2 = gql`
  mutation CreateCJOrderV2($input: CJOrderInput!) {
    createCJOrderV2(input: $input) {
      code
      result
      message
      requestId
      data {
        orderNumber
        orderId
        shipmentOrderId
        iossAmount
        iossTaxHandlingFee
        postageAmount
        productAmount
        productOriginalAmount
        productDiscountAmount
        postageDiscountAmount
        postageOriginalAmount
        totalDiscountAmount
        actualPayment
        orderOriginalAmount
        cjPayUrl
        orderAmount
        logisticsMiss
        orderStatus
        productInfoList {
          storeLineItemId
          lineItemId
          variantId
          isGroup
          quantity
          subOrderProducts {
            lineItemId
            variantId
            quantity
          }
        }
        interceptOrderReasons {
          code
          message
        }
      }
    }
  }
`;


export const ADD_CJ_ORDER_TO_CART = gql`
  mutation AddCJOrderToCart($cjOrderIdList: [String!]!) {
    addCJOrderToCart(cjOrderIdList: $cjOrderIdList) {
      success
      code
      message
      data {
        successCount
        addSuccessOrders
        unInterceptAddressCount
        interceptOrders
      }
    }
  }
`;

export const ADD_CJ_ORDER_TO_CART_CONFIRM = gql`
  mutation AddCJOrderToCartConfirm($cjOrderIdList: [String!]!) {
    addCJOrderToCartConfirm(cjOrderIdList: $cjOrderIdList) {
      success
      code
      message
      data {
        successCount
        submitSuccess
        shipmentsId
        result
        interceptOrders
      }
    }
  }
`;


export const SAVE_GENERATE_PARENT_ORDER = gql`
  mutation SaveGenerateParentOrder($shipmentOrderId: String!) {
    saveGenerateParentOrder(shipmentOrderId: $shipmentOrderId) {
      success
      message
      data {
        orderMoney
        payExpireTime
        payId
        result
        submitSuccess
        unMatchOrderCodes
        successOrders
        unMatchProductCodes
        paymentInformation {
          actualPayment
          balanceDeduction
          billAmount
          canDeduct
          commodityDiscount
          commodityTotalAmount
          couponAmount
          freight
          iossAmount
          iossNumber
          iossTaxHandlingFee
          iossTaxes
          iossType
          orderOriginalAmount
          orderProductAmount
          payableAmount
          postageDiscount
          serviceFee
        }
        interceptOrders
      }
    }
  }
`;

export const GET_CJ_ORDER_LIST = gql`
  query GetCJOrderList(
    $pageNum: Int
    $pageSize: Int
    $orderIds: [String]
    $shipmentOrderId: String
    $orderStatus: String
  ) {
    cjOrderList(
      pageNum: $pageNum
      pageSize: $pageSize
      orderIds: $orderIds
      shipmentOrderId: $shipmentOrderId
      orderStatus: $orderStatus
    ) {
      code
      result
      message
      data {
        pageNum
        pageSize
        total
        list {
          orderId
          orderNum
          cjOrderId
          shippingCountryCode
          shippingProvince
          shippingCity
          shippingPhone
          shippingAddress
          shippingCustomerName
          remark
          orderWeight
          orderStatus
          orderAmount
          productAmount
          postageAmount
          logisticName
          trackNumber
          createDate
          paymentDate
          productList
        }
      }
    }
  }
`;


export const GET_CJ_ORDER_DETAIL = gql`
  query GetCJOrderDetail($orderId: String!, $features: [String]) {
    cjOrderDetail(orderId: $orderId, features: $features) {
      code
      result
      message
      requestId
      data {
        orderId
        orderNum
        platformOrderId
        cjOrderId
        shippingCountryCode
        shippingProvince
        shippingCity
        shippingPhone
        shippingAddress
        shippingCustomerName
        remark
        orderWeight
        orderStatus
        orderAmount
        productAmount
        postageAmount
        logisticName
        trackNumber
        createDate
        paymentDate
        isComplete
        fromCountryCode
        productList {
          vid
          quantity
          sellPrice
          lineItemId
          storeLineItemId
          podPropertiesInfo {
            image
            isFixedCustom
            podVersion
            failedList
            effectImgList
            finish
            customResources
            type
            customMessgae
            productionImgList
            customDesign {
              img
              areaNameEn
              printWidth
              typeName
              type
              scaleX
              backImgList {
                color
                imgSrc
              }
              printHeight
              scaleY
              podType
              top
              areaName
              left
              areaType
              imgicon
              angle
              fontSize
              fontSpace
              sku
            }
          }
        }
      }
    }
  }
`;



export const DELETE_CJ_ORDER = gql`
  mutation DeleteCJOrder($orderId: String!) {
    deleteCJOrder(orderId: $orderId) {
      code
      result
      message
      data
      requestId
    }
  }
`;

export const CONFIRM_CJ_ORDER = gql`
  mutation ConfirmCJOrder($orderId: String!) {
    confirmCJOrder(orderId: $orderId) {
      code
      result
      message
      data
      requestId
    }
  }
`;


export const GET_CJ_BALANCE = gql`
  query GetCJBalance {
    cjGetBalance {
      code
      result
      message
      requestId
      data {
        amount
        noWithdrawalAmount
        freezeAmount
      }
    }
  }
`;

// 2. Payer une commande (v1)
export const CJ_PAY_BALANCE = gql`
  mutation CjPayBalance($orderId: String!) {
    cjPayBalance(orderId: $orderId) {
      code
      result
      message
      data
      requestId
    }
  }
`;

// 3. Payer une commande (v2)
export const CJ_PAY_BALANCE_V2 = gql`
  mutation CjPayBalanceV2($shipmentOrderId: String!, $payId: String!) {
    cjPayBalanceV2(shipmentOrderId: $shipmentOrderId, payId: $payId) {
      code
      result
      message
      data
      requestId
    }
  }
`;



// 1. Calcul du fret (freightCalculate)
export const CJ_FREIGHT_CALCULATE = gql`
  mutation CjFreightCalculate($input: CJFreightCalculateInput!) {
    cjFreightCalculate(input: $input) {
      code
      result
      message
      requestId
      data {
        logisticAging
        logisticPrice
        logisticPriceCn
        logisticName
        taxesFee
        clearanceOperationFee
        totalPostageFee
      }
    }
  }
`;

// 2. Conseil de calcul du fret (freightCalculateTip)
export const CJ_FREIGHT_CALCULATE_TIP = gql`
  mutation CjFreightCalculateTip($input: CJFreightCalculateTipInput!) {
    cjFreightCalculateTip(input: $input) {
      code
      result
      message
      requestId
      success
      data {
        arrivalTime
        discountFee
        discountFeeCNY
        volumeWeight
        option {
          arrivalTime
          cnName
          enName
          id
        }
        ruleTips {
          expression
          interceptType
          max
          min
          msgCode
          msgEn
          type
        }
        ruleTipTypes
        channelId
        error
        errorEn
        optionId
        postage
        postageCNY
        priceIncreases
        reSort
        remoteFee
        remoteFeeCNY
        tip
        uid
        orderId
        unWeightChargeTarget
        floatMaxPrice
        floatMinPrice
        logisticParamRespDTO
        message
        wrapPostage
        wrapPostageCNY
        wrapWeight
        stopWords
        channel {
          cnName
          enName
          id
        }
        cjRespDTO {
          postage
          postageCNY
          remoteFee
          remoteFeeCNY
        }
        destArea {
          cnName
          countryId
          enName
          id
          parentId
          postCode
          shortCode
        }
        srcArea {
          cnName
          countryId
          enName
          id
          parentId
          postCode
          shortCode
        }
        dump
        zonePrice
        allRuleTips {
          expression
          interceptType
          max
          min
          msgCode
          msgEn
          type
        }
        taxesFee
        clearanceOperationFee
      }
    }
  }
`;



export const CJ_TRACK_INFO = gql`
  query CjTrackInfo($trackNumbers: [String!]!) {
    cjTrackInfo(trackNumbers: $trackNumbers) {
      code
      result
      message
      requestId
      data {
        trackingNumber
        logisticName
        trackingFrom
        trackingTo
        deliveryDay
        deliveryTime
        trackingStatus
        lastMileCarrier
        lastTrackNumber
      }
    }
  }
`;




// 1. Liste des produits litigieux d'une commande
export const CJ_DISPUTE_PRODUCTS = gql`
  query CjDisputeProducts($orderId: String!) {
    cjDisputeProducts(orderId: $orderId) {
      code
      result
      message
      requestId
      success
      data {
        orderId
        orderNumber
        productInfoList {
          lineItemId
          cjProductId
          cjVariantId
          canChoose
          price
          quantity
          cjProductName
          cjImage
          sku
          supplierName
        }
      }
    }
  }
`;

// 2. Confirmer le litige (détails, options, motifs)
export const CJ_DISPUTE_CONFIRM_INFO = gql`
  query CjDisputeConfirmInfo($input: CJDisputeConfirmInput!) {
    cjDisputeConfirmInfo(input: $input) {
      code
      result
      message
      requestId
      success
      data {
        orderId
        orderNumber
        maxProductPrice
        maxPostage
        maxIossTaxAmount
        maxIossHandTaxAmount
        maxAmount
        expectResultOptionList
        productInfoList {
          lineItemId
          cjProductId
          cjVariantId
          canChoose
          price
          quantity
          cjProductName
          cjImage
          sku
          supplierName
        }
        disputeReasonList {
          disputeReasonId
          reasonName
        }
      }
    }
  }
`;

// 3. Créer un litige
export const CJ_DISPUTE_CREATE = gql`
  mutation CjDisputeCreate($input: CJDisputeCreateInput!) {
    cjDisputeCreate(input: $input) {
      code
      result
      message
      data
      redirectUri
      requestId
    }
  }
`;

// 4. Annuler un litige
export const CJ_DISPUTE_CANCEL = gql`
  mutation CjDisputeCancel($input: CJDisputeCancelInput!) {
    cjDisputeCancel(input: $input) {
      code
      result
      message
      data
      redirectUri
      requestId
    }
  }
`;

// 5. Lister les litiges
export const CJ_DISPUTE_LIST = gql`
  query CjDisputeList(
    $orderId: String
    $disputeId: String
    $orderNumber: String
    $pageNum: Int
    $pageSize: Int
  ) {
    cjDisputeList(
      orderId: $orderId
      disputeId: $disputeId
      orderNumber: $orderNumber
      pageNum: $pageNum
      pageSize: $pageSize
    ) {
      code
      result
      message
      redirectUri
      requestId
      data {
        pageNum
        pageSize
        total
        list {
          status
          disputeId
          disputeReason
          replacementAmount
          resendOrderId
          refundAmount
          finalDeal
          createDate
          image
          productInfoList {
            lineItemId
            cjProductId
            cjVariantId
            price
            quantity
            cjProductName
            cjImage
            sku
            supplierName
          }
        }
      }
    }
  }
`;


export const CJ_WEBHOOK_SET = gql`
  mutation CjWebhookSet($input: CJWebhookSetInput!) {
    cjWebhookSet(input: $input) {
      code
      result
      message
      data
      requestId
    }
  }
`;