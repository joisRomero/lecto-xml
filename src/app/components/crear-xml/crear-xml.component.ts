import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-crear-xml',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './crear-xml.component.html',
  styleUrl: './crear-xml.component.css',
})
export class CrearXMLComponent {
  comprobante = {
    fileName: '',
    ruc: '',
    razonSocial: '',
    tipoComprobante: '',
    numeroComprobante: '',
    fechaEmision: '',
    terminosPago: 0,
    fechaVencimiento: '',
    moneda: '',
    subtotal: 0,
    igv: 0,
    total: 0,
  };

  public tiposDocumentos = [
    {
      value: '01',
      label: 'Factura',
    },
    {
      value: '03',
      label: 'Boleta de Venta', 
    }, 
    {
      value: '07',
      label: 'Nota de Crédito',
    },
    {
      value: '08',
      label: 'Nota de Débito',
    },
  ]

  public monedas = [
    { value: 'PEN', label: 'Soles' },
    { value: 'USD', label: 'Dólares Americanos' },
    { value: 'EUR', label: 'Euros' },
    { value: 'CLP', label: 'Pesos Chilenos' },
    { value: 'COP', label: 'Pesos Colombianos' },
    { value: 'MXN', label: 'Pesos Mexicanos' },
    { value: 'BRL', label: 'Reales Brasileños' },
    { value: 'ARS', label: 'Pesos Argentinos' },
    { value: 'GBP', label: 'Libras Esterlinas' },
    { value: 'JPY', label: 'Yenes Japoneses' },
    { value: 'CHF', label: 'Francos Suizos' },
    { value: 'CAD', label: 'Dólares Canadienses' },
    { value: 'AUD', label: 'Dólares Australianos' },
    { value: 'CNY', label: 'Yuanes Chinos' },
    { value: 'INR', label: 'Rupias Indias' },
    { value: 'RUB', label: 'Rublos Rusos' },
    { value: 'ZAR', label: 'Rands Sudafricanos' },
    { value: 'HKD', label: 'Dólares de Hong Kong' },
    { value: 'SGD', label: 'Dólares de Singapur' },
    { value: 'KRW', label: 'Wones Surcoreanos' },
    { value: 'NZD', label: 'Dólares Neozelandeses' },
  ];

  generarXML() {
    console.log('Generando XML con los datos:', this.comprobante);
    // 1. Define the base XML template string
    const xmlTemplate = `<?xml version="1.0" encoding="UTF-8"?>
<Invoice xmlns="urn:oasis:names:specification:ubl:schema:xsd:Invoice-2" xmlns:sac="urn:sunat:names:specification:ubl:peru:schema:xsd:SunatAggregateComponents-1" xmlns:cac="urn:oasis:names:specification:ubl:schema:xsd:CommonAggregateComponents-2" xmlns:cbc="urn:oasis:names:specification:ubl:schema:xsd:CommonBasicComponents-2" xmlns:udt="urn:un:unece:uncefact:data:specification:UnqualifiedDataTypesSchemaModule:2" xmlns:ccts="urn:un:unece:uncefact:documentation:2" xmlns:ext="urn:oasis:names:specification:ubl:schema:xsd:CommonExtensionComponents-2" xmlns:qdt="urn:oasis:names:specification:ubl:schema:xsd:QualifiedDatatypes-2" xmlns:ds="http://www.w3.org/2000/09/xmldsig#" xmlns:schemaLocation="urn:oasis:names:specification:ubl:schema:xsd:Invoice-2 ..\\xsd\\maindoc\\UBLPE-Invoice-2.1.xsd" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
    <ext:UBLExtensions>
        <ext:UBLExtension>
            <ext:ExtensionContent>
                <ds:Signature Id="SF139-78172-241205153032">
                    <ds:SignedInfo>
                        <ds:CanonicalizationMethod Algorithm="http://www.w3.org/TR/2001/REC-xml-c14n-20010315"/>
                        <ds:SignatureMethod Algorithm="http://www.w3.org/2000/09/xmldsig#rsa-sha1"/>
                        <ds:Reference URI="">
                            <ds:Transforms>
                                <ds:Transform Algorithm="http://www.w3.org/2000/09/xmldsig#enveloped-signature"/>
                            </ds:Transforms>
                            <ds:DigestMethod Algorithm="http://www.w3.org/2000/09/xmldsig#sha1"/>
                            <ds:DigestValue>0F3ozTKQV/mbjT5TCCRY0YVBaPo=</ds:DigestValue>
                        </ds:Reference>
                    </ds:SignedInfo>
                    <ds:SignatureValue></ds:SignatureValue>
                    <ds:KeyInfo>
                        <ds:X509Data>
                            <ds:X509Certificate></ds:X509Certificate>
                        </ds:X509Data>
                    </ds:KeyInfo>
                </ds:Signature>
            </ext:ExtensionContent>
        </ext:UBLExtension>
        <ext:UBLExtension>
            <ext:ExtensionContent>
                <CustomText>
                    <Text name="Cliente">
                        <![CDATA[002287]]>
                    </Text>
                    <Text name="CLIENTE">
                        <![CDATA[002287]]>
                    </Text>
                    <Text name="TotInafecto">
                        <![CDATA[0.00]]>
                    </Text>
                    <Text name="TotAfecto">
                        <![CDATA[7164.14]]>
                    </Text>
                    <Text name="TotIGV">
                        <![CDATA[1289.55]]>
                    </Text>
                    <Text name="correodist">
                        <![CDATA[cuentasporpagar@antamina.com,e-facturacion@antamina.com,wherrera@antamina.com]]>
                    </Text>
                    <Text name="CorreoCliente">
                        <![CDATA[cuentasporpagar@antamina.com,e-facturacion@antamina.com,wherrera@antamina.com]]>
                    </Text>
                    <Text name="Cliente">
                        <![CDATA[002287]]>
                    </Text>
                    <Text name="CLIENTE">
                        <![CDATA[002287]]>
                    </Text>
                    <Text name="REFERENCIA1">
                        <![CDATA[OC:4000001941 HHEE ALMACENAJE OCTUBRE 2024]]>
                    </Text>
                    <Text name="REFERENCIA2">
                        <![CDATA[OC 4000001941]]>
                    </Text>
                    <Text name="REFERENCIA3">
                        <![CDATA[HES 1000031520]]>
                    </Text>
                    <Text name="REFDETALLES1">
                        <![CDATA[1000026227]]>
                    </Text>
                    <Text name="MostrarUnidad">
                        <![CDATA[No]]>
                    </Text>
                    <Section name="MensajesAt">
                        <Detail>
                            <Value>
                                <![CDATA[1]]>
                            </Value>
                            <Value>
                                <![CDATA[OPERACION SUJETA AL SPOT CON EL GOB. CENTRAL POR EL 12 % - CUENTA 362956]]>
                            </Value>
                        </Detail>
                        <Detail>
                            <Value>
                                <![CDATA[2]]>
                            </Value>
                            <Value>
                                <![CDATA[Val.Ref.Detrac.: 1014.44 Valor Referencial S/. 0]]>
                            </Value>
                        </Detail>
                    </Section>
                </CustomText>
            </ext:ExtensionContent>
        </ext:UBLExtension>
    </ext:UBLExtensions>
    <cbc:UBLVersionID>2.1</cbc:UBLVersionID>
    <cbc:CustomizationID>2.0</cbc:CustomizationID>
    <cbc:ID>${this.comprobante.numeroComprobante}</cbc:ID>
    <cbc:IssueDate>${this.comprobante.fechaEmision}</cbc:IssueDate>
    <cbc:InvoiceTypeCode listID="1001">${this.comprobante.tipoComprobante}</cbc:InvoiceTypeCode>
    <cbc:Note languageLocaleID="1000">
        <![CDATA[OCHO MIL CUATROCIENTOSCINCUENTA Y TRES CON 69 /100 SOLES]]>
    </cbc:Note>
    <cbc:Note languageLocaleID="2006">
        <![CDATA[Operación Sujeta a Detracciones]]>
    </cbc:Note>
    <cbc:DocumentCurrencyCode>${this.comprobante.moneda}</cbc:DocumentCurrencyCode>
    <cac:OrderReference>
        <cbc:ID>
            <![CDATA[4000001941]]>
        </cbc:ID>
    </cac:OrderReference>
    <cac:Signature>
        <cbc:ID>SF${this.comprobante.numeroComprobante}</cbc:ID>
        <cac:SignatoryParty>
            <cac:PartyIdentification>
                <cbc:ID>${this.comprobante.ruc}</cbc:ID>
            </cac:PartyIdentification>
            <cac:PartyName>
                <cbc:Name>
                    <![CDATA[SUNAT]]>
                </cbc:Name>
            </cac:PartyName>
        </cac:SignatoryParty>
        <cac:DigitalSignatureAttachment>
            <cac:ExternalReference>
                <cbc:URI>SF${this.comprobante.numeroComprobante}-241205153032</cbc:URI>
            </cac:ExternalReference>
        </cac:DigitalSignatureAttachment>
    </cac:Signature>
    <cac:AccountingSupplierParty>
        <cac:Party>
            <cac:PartyIdentification>
                <cbc:ID schemeID="6">${this.comprobante.ruc}</cbc:ID>
            </cac:PartyIdentification>
            <cac:PartyName>
                <cbc:Name>
                    <![CDATA[RANSA]]>
                </cbc:Name>
            </cac:PartyName>
            <cac:PartyLegalEntity>
                <cbc:RegistrationName>
                    <![CDATA[${this.comprobante.razonSocial}]]>
                </cbc:RegistrationName>
                <cac:RegistrationAddress>
                    <cbc:ID>
                        <![CDATA[070103]]>
                    </cbc:ID>
                    <cbc:AddressTypeCode>0000</cbc:AddressTypeCode>
                    <cbc:CityName>
                        <![CDATA[CALLAO]]>
                    </cbc:CityName>
                    <cbc:CountrySubentity>
                        <![CDATA[CALLAO]]>
                    </cbc:CountrySubentity>
                    <cbc:District>
                        <![CDATA[CALLAO]]>
                    </cbc:District>
                    <cac:AddressLine>
                        <cbc:Line>
                            <![CDATA[AV. ARGENTINA 2833]]>
                        </cbc:Line>
                    </cac:AddressLine>
                    <cac:Country>
                        <cbc:IdentificationCode>PE</cbc:IdentificationCode>
                    </cac:Country>
                </cac:RegistrationAddress>
            </cac:PartyLegalEntity>
        </cac:Party>
    </cac:AccountingSupplierParty>
    <cac:AccountingCustomerParty>
        <cac:Party>
            <cac:PartyIdentification>
                <cbc:ID schemeID="6">20330262428</cbc:ID>
            </cac:PartyIdentification>
            <cac:PostalAddress>
                <cbc:District>
                    <![CDATA[]]>
                </cbc:District>
                <cac:AddressLine>
                    <cbc:Line>
                        <![CDATA[AV. EL DERBY NRO. 055 DPTO. 801 (TORRE 1) SANTIAGO DE SURCO LIMA]]>
                    </cbc:Line>
                </cac:AddressLine>
                <cac:Country>
                    <cbc:IdentificationCode>PE</cbc:IdentificationCode>
                </cac:Country>
            </cac:PostalAddress>
            <cac:PartyLegalEntity>
                <cbc:RegistrationName>
                    <![CDATA[COMPANIA MINERA ANTAMINA S.A]]>
                </cbc:RegistrationName>
                <cac:RegistrationAddress>
                    <cbc:ID>
                        <![CDATA[]]>
                    </cbc:ID>
                    <cac:AddressLine>
                        <cbc:Line>
                            <![CDATA[AV. EL DERBY NRO. 055 DPTO. 801 (TORRE 1) SANTIAGO DE SURCO LIMA]]>
                        </cbc:Line>
                    </cac:AddressLine>
                    <cac:Country>
                        <cbc:IdentificationCode>PE</cbc:IdentificationCode>
                    </cac:Country>
                </cac:RegistrationAddress>
            </cac:PartyLegalEntity>
        </cac:Party>
    </cac:AccountingCustomerParty>
    <cac:PaymentMeans>
        <cbc:ID>Detraccion</cbc:ID>
        <cbc:PaymentMeansCode>001</cbc:PaymentMeansCode>
        <cac:PayeeFinancialAccount>
            <cbc:ID>362956</cbc:ID>
        </cac:PayeeFinancialAccount>
    </cac:PaymentMeans>
    <cac:PaymentTerms>
        <cbc:ID>Detraccion</cbc:ID>
        <cbc:PaymentMeansID>037</cbc:PaymentMeansID>
        <cbc:PaymentPercent>12.00</cbc:PaymentPercent>
        <cbc:Amount currencyID="${this.comprobante.moneda}">1014.44</cbc:Amount>
    </cac:PaymentTerms>
    <cac:PaymentTerms>
        <cbc:ID>FormaPago</cbc:ID>
        <cbc:PaymentMeansID>Credito</cbc:PaymentMeansID>
        <cbc:Amount currencyID="${this.comprobante.moneda}">7439.25</cbc:Amount>
    </cac:PaymentTerms>
    <cac:PaymentTerms>
        <cbc:ID>FormaPago</cbc:ID>
        <cbc:PaymentMeansID>Cuota001</cbc:PaymentMeansID>
        <cbc:Amount currencyID="${this.comprobante.moneda}">7439.25</cbc:Amount>
        <cbc:PaymentDueDate>${this.comprobante.fechaVencimiento}</cbc:PaymentDueDate>
    </cac:PaymentTerms>
    <cac:TaxTotal>
        <cbc:TaxAmount currencyID="${this.comprobante.moneda}">${this.comprobante.igv}</cbc:TaxAmount>
        <cac:TaxSubtotal>
            <cbc:TaxableAmount currencyID="${this.comprobante.moneda}">${this.comprobante.subtotal}</cbc:TaxableAmount>
            <cbc:TaxAmount currencyID="${this.comprobante.moneda}">${this.comprobante.igv}</cbc:TaxAmount>
            <cac:TaxCategory>
                <cac:TaxScheme>
                    <cbc:ID>1000</cbc:ID>
                    <cbc:Name>IGV</cbc:Name>
                    <cbc:TaxTypeCode>VAT</cbc:TaxTypeCode>
                </cac:TaxScheme>
            </cac:TaxCategory>
        </cac:TaxSubtotal>
    </cac:TaxTotal>
    <cac:LegalMonetaryTotal>
        <cbc:LineExtensionAmount currencyID="${this.comprobante.moneda}">${this.comprobante.subtotal}</cbc:LineExtensionAmount>
        <cbc:TaxExclusiveAmount currencyID="${this.comprobante.moneda}">${this.comprobante.igv}</cbc:TaxExclusiveAmount>
        <cbc:TaxInclusiveAmount currencyID="${this.comprobante.moneda}">${this.comprobante.total}</cbc:TaxInclusiveAmount>
        <cbc:PayableAmount currencyID="${this.comprobante.moneda}">${this.comprobante.total}</cbc:PayableAmount>
    </cac:LegalMonetaryTotal>
    <cac:InvoiceLine>
        <cbc:ID>1</cbc:ID>
        <cbc:InvoicedQuantity unitCode="EA">1.00</cbc:InvoicedQuantity>
        <cbc:LineExtensionAmount currencyID="${this.comprobante.moneda}">${this.comprobante.subtotal}</cbc:LineExtensionAmount>
        <cac:PricingReference>
            <cac:AlternativeConditionPrice>
                <cbc:PriceAmount currencyID="${this.comprobante.moneda}">8453.6852</cbc:PriceAmount>
                <cbc:PriceTypeCode>01</cbc:PriceTypeCode>
            </cac:AlternativeConditionPrice>
        </cac:PricingReference>
        <cac:TaxTotal>
            <cbc:TaxAmount currencyID="${this.comprobante.moneda}">${this.comprobante.igv}</cbc:TaxAmount>
            <cac:TaxSubtotal>
                <cbc:TaxableAmount currencyID="${this.comprobante.moneda}">${this.comprobante.subtotal}</cbc:TaxableAmount>
                <cbc:TaxAmount currencyID="${this.comprobante.moneda}">${this.comprobante.igv}</cbc:TaxAmount>
                <cac:TaxCategory>
                    <cbc:ID>S</cbc:ID>
                    <cbc:Percent>18.00</cbc:Percent>
                    <cbc:TaxExemptionReasonCode>10</cbc:TaxExemptionReasonCode>
                    <cac:TaxScheme>
                        <cbc:ID>1000</cbc:ID>
                        <cbc:Name>IGV</cbc:Name>
                        <cbc:TaxTypeCode>VAT</cbc:TaxTypeCode>
                    </cac:TaxScheme>
                </cac:TaxCategory>
            </cac:TaxSubtotal>
        </cac:TaxTotal>
        <cac:Item>
            <cbc:Description>
                <![CDATA[Horas Extras supervisor - hhee al 25%]]>
            </cbc:Description>
            <cac:SellersItemIdentification>
                <cbc:ID>540076</cbc:ID>
            </cac:SellersItemIdentification>
            <cac:CommodityClassification>
                <cbc:ItemClassificationCode>00000000</cbc:ItemClassificationCode>
            </cac:CommodityClassification>
        </cac:Item>
        <cac:Price>
            <cbc:PriceAmount currencyID="${this.comprobante.moneda}">${this.comprobante.subtotal}</cbc:PriceAmount>
        </cac:Price>
    </cac:InvoiceLine>
</Invoice>`;

    this.downloadXml(xmlTemplate, this.comprobante.fileName + '.xml');
  }

  generarNumeroComprobante(): void {
    let numero = '';
    if (!this.comprobante.tipoComprobante) {
      alert('Por favor, seleccione un tipo de comprobante.');
      return;
    }
    if (this.comprobante.tipoComprobante === '03') {
      numero = `B001-${Math.floor(10000000 + Math.random() * 90000000).toString()}`;
    } else if (this.comprobante.tipoComprobante === '07') {
      numero = `FC01-${Math.floor(10000000 + Math.random() * 90000000).toString()}`;
    } else if (this.comprobante.tipoComprobante === '08') {
      numero = `FD01-${Math.floor(10000000 + Math.random() * 90000000).toString()}`;
    } else {
      numero = `F001-${Math.floor(10000000 + Math.random() * 90000000).toString()}`;
    }
    this.comprobante.numeroComprobante = numero;
  }

  calcularTotales(): void {
    this.comprobante.igv = parseFloat((this.comprobante.subtotal * 0.18).toFixed(2));
    this.comprobante.total = parseFloat((this.comprobante.subtotal + this.comprobante.igv).toFixed(2));
  }

  calcularFechaVencimiento(): void {
    if (this.comprobante.fechaEmision && this.comprobante.terminosPago) {
      const fechaEmision = new Date(this.comprobante.fechaEmision);
      fechaEmision.setDate(fechaEmision.getDate() + this.comprobante.terminosPago);
      const year = fechaEmision.getFullYear();
      const month = (fechaEmision.getMonth() + 1).toString().padStart(2, '0');
      const day = fechaEmision.getDate().toString().padStart(2, '0');
      this.comprobante.fechaVencimiento = `${year}-${month}-${day}`;
    } else {
      this.comprobante.fechaVencimiento = '';
    }
  }

  downloadXml(xmlString: string, fileName: string) {
    const blob = new Blob([xmlString], { type: 'application/xml' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  }
}
