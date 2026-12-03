@AccessControl.authorizationCheck: #NOT_REQUIRED
@EndUserText.label: 'Asset mass processing - asset data'
define view entity ZI_CFA_AMP_AssetDL
  with parameters
    P_KeyDate : vdm_v_key_date
  as select from I_FixedAsset as FA
    left outer join I_FixedAssetAssgmt as TD on  TD.CompanyCode       = FA.CompanyCode
                                             and TD.MasterFixedAsset  = FA.MasterFixedAsset
                                             and TD.FixedAsset        = FA.FixedAsset
                                             and TD.ValidityStartDate <= $parameters.P_KeyDate
                                             and TD.ValidityEndDate   >= $parameters.P_KeyDate
    left outer join I_FixedAssetForLedger as LD on  LD.CompanyCode      = FA.CompanyCode
                                                and LD.MasterFixedAsset = FA.MasterFixedAsset
                                                and LD.FixedAsset       = FA.FixedAsset
                                                and LD.Ledger           = '0L'
    left outer join I_AssetValuationForLedger as VL on  VL.CompanyCode               = FA.CompanyCode
                                                    and VL.MasterFixedAsset          = FA.MasterFixedAsset
                                                    and VL.FixedAsset                = FA.FixedAsset
                                                    and VL.Ledger                    = '0L'
                                                    and VL.AssetRealDepreciationArea = '01'
                                                    and VL.ValidityStartDate        <= $parameters.P_KeyDate
                                                    and VL.ValidityEndDate          >= $parameters.P_KeyDate
    left outer join I_EnterpriseProjectElement as WB on WB.WBSElementInternalID = TD.WBSElementInternalID_2
    left outer join I_CostCenter        as CC on  CC.ControllingArea   = TD.ControllingArea
                                              and CC.CostCenter        = TD.CostCenter
                                              and CC.ValidityStartDate <= $parameters.P_KeyDate
                                              and CC.ValidityEndDate   >= $parameters.P_KeyDate
{
  key FA.CompanyCode,
  key FA.MasterFixedAsset,
  key FA.FixedAsset,
      FA.AssetClass,
      FA.FixedAssetDescription,
      FA.AssetAdditionalDescription,
      FA.AssetSerialNumber,
      FA.BaseUnit                       as BaseUnitSAPCode,
      FA.Inventory,
      FA.InventoryNote,
      FA.InventoryIsCounted,
      FA.LastInventoryDate,
      FA.FixedAssetOrderDate,
      FA.Supplier,
      FA.AssetManufacturerName,
      FA.AssetCountryOfOrigin,
      FA.AssetTypeName,
      FA.PartnerCompany,
      FA.InHouseProdnPercent,
      FA.AssetIsAcquiredUsed,
      FA.OriginalCompanyCode,
      FA.OriginalMasterFixedAsset,
      FA.OriginalFixedAsset,
      FA.OriginalFixedAssetValueDate,
      FA.OriginalAcquisitionFiscalYear,
      FA.OriginalAcquisitionAmount,
      FA.OriginalAcquisitionCurrency,
      FA.AssetLifecycleStatus,
      FA.IsMainAsset,
      FA.CreationDate,
      FA.LastChangeDate,
      TD.ValidityStartDate              as AssgmtValidFrom,
      TD.ValidityEndDate                as AssgmtValidTo,
      TD.ControllingArea,
      TD.CostCenter,
      WB.ProjectElement                 as WBSElementExternalID,
      TD.ProfitCenter,
      TD.Segment,
      TD.Plant,
      TD.AssetLocation,
      TD.Room,
      TD.VehicleLicensePlateNumber,
      TD.TaxJurisdiction,
      TD.BusinessPlace,
      TD.Fund,
      TD.GrantID,
      TD.FunctionalArea,
      CC.FunctionalArea as CostCenterFunctionalArea,
      cast( case when CC.FunctionalArea is not null and CC.FunctionalArea <> TD.FunctionalArea then 'X' else ' ' end as abap.char(1) ) as FunctionalAreaMismatch,
      LD.Ledger,
      LD.AssetCapitalizationDate,
      LD.AssetDeactivationDate,
      cast( case when LD.AssetDeactivationDate is null or LD.AssetDeactivationDate = '00000000' then ' ' else 'X' end as abap.char(1) ) as AssetIsRetired,
      LD.LastRevaluationDate,
      VL.AssetRealDepreciationArea      as AssetDepreciationArea,
      VL.ValidityStartDate              as DeprValidFrom,
      VL.ValidityEndDate                as DeprValidTo,
      VL.DepreciationStartDate,
      VL.SpecialDeprStartDate,
      VL.AssetOpgReadinessDate,
      VL.DeprKeyChangeoverYear,
      VL.DeprKeyChangeoverPeriod,
      VL.DepreciationKey,
      VL.DepreciationProfile,
      VL.PlannedUsefulLifeInYears,
      VL.PlannedUsefulLifeInPeriods,
      VL.VariableDeprPercent,
      VL.AcqnProdnCostScrapPercent,
      VL.DeprCalcBaseValuePercent,
      VL.ShiftOperationFactor,
      VL.IsShutDown,
      VL.ScrapAmountInCoCodeCrcy,
      VL.CompanyCodeCurrency,
      VL.FixedAssetUsageObject,
      VL.AssetRevaluationIndex
}
