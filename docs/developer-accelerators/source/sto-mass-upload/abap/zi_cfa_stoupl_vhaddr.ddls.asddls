@AccessControl.authorizationCheck: #NOT_REQUIRED
@EndUserText.label: 'STO upload - plant and store addresses'
@ObjectModel.dataCategory: #VALUE_HELP
@ObjectModel.usageType: { serviceQuality: #C, sizeCategory: #S, dataClass: #MASTER }
@Metadata.ignorePropagatedAnnotations: true
@Search.searchable: true
define view entity ZI_CFA_STOUPL_VhAddr
  as select from I_StorageLocationAddress as s
    inner join   I_OrganizationAddress    as a on  a.AddressID                 = s.AddressID
                                               and a.AddressPersonID           = ''
                                               and a.AddressRepresentationCode = ''
    inner join   I_StorageLocation        as l on  l.Plant           = s.Plant
                                               and l.StorageLocation = s.StorageLocation
{
      @Search.defaultSearchElement: true
  key cast( s.Plant           as abap.char(4) )  as Plant,
  key cast( s.StorageLocation as abap.char(4) )  as StorageLocation,
  key cast( s.AddressID       as abap.char(10) ) as AddressID,
      @Search.defaultSearchElement: true
      @Search.fuzzinessThreshold: 0.8
      cast( l.StorageLocationName as abap.char(40) ) as LocationName,
      cast( a.AddresseeName1 as abap.char(40) ) as Name1,
      cast( a.AddresseeName2 as abap.char(40) ) as Name2,
      @Search.defaultSearchElement: true
      @Search.fuzzinessThreshold: 0.8
      cast( a.StreetName  as abap.char(60) ) as StreetName,
      cast( a.HouseNumber as abap.char(10) ) as HouseNumber,
      @Search.defaultSearchElement: true
      @Search.fuzzinessThreshold: 0.8
      cast( a.CityName    as abap.char(40) ) as CityName,
      cast( a.PostalCode  as abap.char(10) ) as PostalCode,
      cast( a.Region      as abap.char(3) )  as Region,
      cast( a.Country     as abap.char(3) )  as Country
}
union select from I_Plant as p
    inner join   I_OrganizationAddress as a on  a.AddressID                 = p.AddressID
                                            and a.AddressPersonID           = ''
                                            and a.AddressRepresentationCode = ''
{
  key cast( p.Plant     as abap.char(4) )  as Plant,
  key cast( ''          as abap.char(4) )  as StorageLocation,
  key cast( p.AddressID as abap.char(10) ) as AddressID,
      cast( p.PlantName as abap.char(40) ) as LocationName,
      cast( a.AddresseeName1 as abap.char(40) ) as Name1,
      cast( a.AddresseeName2 as abap.char(40) ) as Name2,
      cast( a.StreetName  as abap.char(60) ) as StreetName,
      cast( a.HouseNumber as abap.char(10) ) as HouseNumber,
      cast( a.CityName    as abap.char(40) ) as CityName,
      cast( a.PostalCode  as abap.char(10) ) as PostalCode,
      cast( a.Region      as abap.char(3) )  as Region,
      cast( a.Country     as abap.char(3) )  as Country
}
