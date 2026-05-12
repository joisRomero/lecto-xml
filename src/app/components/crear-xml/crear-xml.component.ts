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
    ruc: '',
    razonSocial: '',
    tipoComprobante: '00',
    numeroComprobante: '',
    fechaEmision: '',
    terminosPago: 0,
    fechaVencimiento: '',
    moneda: '',
    subtotal: 0,
    igv: 0,
    total: 0,
    numeroReferencia: '',
    nombreArchivo: '',
  };

  public tiposDocumentos = [
    {
      value: '01',
      label: 'Factura',
    },
    {
      value: '02',
      label: 'Recibo por Honorarios',
    },
    {
      value: '07',
      label: 'Nota de Crédito',
    },
    {
      value: '08',
      label: 'Nota de Débito',
    },
  ];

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

  onTipoComprobanteChange(): void {
    this.comprobante.numeroReferencia = '';
  }

  generarXML(): void {
    let xmlTemplate = '';
 
    switch (this.comprobante.tipoComprobante) {
      case '01':
        xmlTemplate = this.generarXMLFactura();
        break;
      case '02':
        xmlTemplate = this.generarXMLReciboHonorarios();
        break;
      case '07':
        xmlTemplate = this.generarXMLNotaCredito();
        break;
      case '08':
        xmlTemplate = this.generarXMLNotaDebito();
        break;
      default:
        alert('Tipo de comprobante no soportado.');
        return;
    }
 
    this.downloadXml(xmlTemplate, this.getNombreComprobante() + '.xml');
  }

  private generarXMLFactura(): string {
    return `<?xml version="1.0" encoding="UTF-8"?>
<Invoice xmlns="urn:oasis:names:specification:ubl:schema:xsd:Invoice-2"
    xmlns:cac="urn:oasis:names:specification:ubl:schema:xsd:CommonAggregateComponents-2"
    xmlns:cbc="urn:oasis:names:specification:ubl:schema:xsd:CommonBasicComponents-2"
    xmlns:ext="urn:oasis:names:specification:ubl:schema:xsd:CommonExtensionComponents-2"
    xmlns:ds="http://www.w3.org/2000/09/xmldsig#">
  <ext:UBLExtensions>
    <ext:UBLExtension>
      <ext:ExtensionContent>
        <ds:Signature Id="SF${this.comprobante.numeroComprobante}">
          <ds:SignedInfo>
            <ds:CanonicalizationMethod Algorithm="http://www.w3.org/TR/2001/REC-xml-c14n-20010315"/>
            <ds:SignatureMethod Algorithm="http://www.w3.org/2000/09/xmldsig#rsa-sha1"/>
            <ds:Reference URI="">
              <ds:Transforms>
                <ds:Transform Algorithm="http://www.w3.org/2000/09/xmldsig#enveloped-signature"/>
              </ds:Transforms>
              <ds:DigestMethod Algorithm="http://www.w3.org/2000/09/xmldsig#sha1"/>
              <ds:DigestValue></ds:DigestValue>
            </ds:Reference>
          </ds:SignedInfo>
          <ds:SignatureValue></ds:SignatureValue>
          <ds:KeyInfo><ds:X509Data><ds:X509Certificate></ds:X509Certificate></ds:X509Data></ds:KeyInfo>
        </ds:Signature>
      </ext:ExtensionContent>
    </ext:UBLExtension>
  </ext:UBLExtensions>
  <cbc:UBLVersionID>2.1</cbc:UBLVersionID>
  <cbc:CustomizationID>2.0</cbc:CustomizationID>
  <cbc:ID>${this.comprobante.numeroComprobante}</cbc:ID>
  <cbc:IssueDate>${this.comprobante.fechaEmision}</cbc:IssueDate>
  <cbc:InvoiceTypeCode listID="0101">01</cbc:InvoiceTypeCode>
  <cbc:DocumentCurrencyCode>${this.comprobante.moneda}</cbc:DocumentCurrencyCode>
  <cac:Signature>
    <cbc:ID>SF${this.comprobante.numeroComprobante}</cbc:ID>
    <cac:SignatoryParty>
      <cac:PartyIdentification>
        <cbc:ID>${this.comprobante.ruc}</cbc:ID>
      </cac:PartyIdentification>
      <cac:PartyName><cbc:Name><![CDATA[${this.comprobante.razonSocial}]]></cbc:Name></cac:PartyName>
    </cac:SignatoryParty>
    <cac:DigitalSignatureAttachment>
      <cac:ExternalReference><cbc:URI>SF${this.comprobante.numeroComprobante}</cbc:URI></cac:ExternalReference>
    </cac:DigitalSignatureAttachment>
  </cac:Signature>
  <cac:AccountingSupplierParty>
    <cac:Party>
      <cac:PartyIdentification>
        <cbc:ID schemeID="6">${this.comprobante.ruc}</cbc:ID>
      </cac:PartyIdentification>
      <cac:PartyLegalEntity>
        <cbc:RegistrationName><![CDATA[${this.comprobante.razonSocial}]]></cbc:RegistrationName>
      </cac:PartyLegalEntity>
    </cac:Party>
  </cac:AccountingSupplierParty>
  <cac:AccountingCustomerParty>
    <cac:Party>
      <cac:PartyIdentification>
        <cbc:ID schemeID="6"></cbc:ID>
      </cac:PartyIdentification>
      <cac:PartyLegalEntity>
        <cbc:RegistrationName><![CDATA[]]></cbc:RegistrationName>
      </cac:PartyLegalEntity>
    </cac:Party>
  </cac:AccountingCustomerParty>
  <cac:PaymentTerms>
    <cbc:ID>FormaPago</cbc:ID>
    <cbc:PaymentMeansID>Credito</cbc:PaymentMeansID>
    <cbc:Amount currencyID="${this.comprobante.moneda}">${this.comprobante.total}</cbc:Amount>
  </cac:PaymentTerms>
  <cac:PaymentTerms>
    <cbc:ID>FormaPago</cbc:ID>
    <cbc:PaymentMeansID>Cuota001</cbc:PaymentMeansID>
    <cbc:Amount currencyID="${this.comprobante.moneda}">${this.comprobante.total}</cbc:Amount>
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
    <cbc:TaxExclusiveAmount currencyID="${this.comprobante.moneda}">${this.comprobante.subtotal}</cbc:TaxExclusiveAmount>
    <cbc:TaxInclusiveAmount currencyID="${this.comprobante.moneda}">${this.comprobante.total}</cbc:TaxInclusiveAmount>
    <cbc:PayableAmount currencyID="${this.comprobante.moneda}">${this.comprobante.total}</cbc:PayableAmount>
  </cac:LegalMonetaryTotal>
  <cac:InvoiceLine>
    <cbc:ID>1</cbc:ID>
    <cbc:InvoicedQuantity unitCode="EA">1.00</cbc:InvoicedQuantity>
    <cbc:LineExtensionAmount currencyID="${this.comprobante.moneda}">${this.comprobante.subtotal}</cbc:LineExtensionAmount>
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
      <cbc:Description><![CDATA[Descripción del servicio o producto]]></cbc:Description>
    </cac:Item>
    <cac:Price>
      <cbc:PriceAmount currencyID="${this.comprobante.moneda}">${this.comprobante.subtotal}</cbc:PriceAmount>
    </cac:Price>
  </cac:InvoiceLine>
</Invoice>`;
  }
 
  private generarXMLReciboHonorarios(): string {
    // En RH la retención es 8% sobre el total (honorarios)
    const retencion = parseFloat((this.comprobante.total * 0.08).toFixed(2));
    const neto = parseFloat((this.comprobante.total - retencion).toFixed(2));
 
    return `<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<Invoice xmlns="urn:oasis:names:specification:ubl:schema:xsd:Invoice-2"
    xmlns:cac="urn:oasis:names:specification:ubl:schema:xsd:CommonAggregateComponents-2"
    xmlns:cbc="urn:oasis:names:specification:ubl:schema:xsd:CommonBasicComponents-2"
    xmlns:ext="urn:oasis:names:specification:ubl:schema:xsd:CommonExtensionComponents-2"
    xmlns:ds="http://www.w3.org/2000/09/xmldsig#">
  <ext:UBLExtensions>
    <ext:UBLExtension>
      <ext:ExtensionContent>
        <ds:Signature>
          <ds:SignedInfo>
            <ds:CanonicalizationMethod Algorithm="http://www.w3.org/TR/2001/REC-xml-c14n-20010315"/>
            <ds:SignatureMethod Algorithm="http://www.w3.org/2001/04/xmldsig-more#rsa-sha256"/>
            <ds:Reference URI="">
              <ds:Transforms>
                <ds:Transform Algorithm="http://www.w3.org/2000/09/xmldsig#enveloped-signature"/>
              </ds:Transforms>
              <ds:DigestMethod Algorithm="http://www.w3.org/2001/04/xmlenc#sha256"/>
              <ds:DigestValue></ds:DigestValue>
            </ds:Reference>
          </ds:SignedInfo>
          <ds:SignatureValue></ds:SignatureValue>
          <ds:KeyInfo><ds:X509Data><ds:X509Certificate></ds:X509Certificate></ds:X509Data></ds:KeyInfo>
        </ds:Signature>
      </ext:ExtensionContent>
    </ext:UBLExtension>
  </ext:UBLExtensions>
  <cbc:ID>${this.comprobante.numeroComprobante}</cbc:ID>
  <cbc:IssueDate>${this.comprobante.fechaEmision}</cbc:IssueDate>
  <cbc:InvoiceTypeCode>01</cbc:InvoiceTypeCode>
  <cac:Signature>
    <cbc:ID>0001-0001</cbc:ID>
    <cac:SignatoryParty>
      <cac:PartyName><cbc:Name>${this.comprobante.razonSocial}</cbc:Name></cac:PartyName>
    </cac:SignatoryParty>
    <cac:DigitalSignatureAttachment>
      <cac:ExternalReference><cbc:URI>sunatSign</cbc:URI></cac:ExternalReference>
    </cac:DigitalSignatureAttachment>
  </cac:Signature>
  <cac:AccountingSupplierParty>
    <cbc:CustomerAssignedAccountID>${this.comprobante.ruc}</cbc:CustomerAssignedAccountID>
    <cac:Party>
      <cac:PartyName>
        <cbc:Name>${this.comprobante.razonSocial}</cbc:Name>
      </cac:PartyName>
    </cac:Party>
  </cac:AccountingSupplierParty>
  <cac:AccountingCustomerParty>
    <cbc:CustomerAssignedAccountID></cbc:CustomerAssignedAccountID>
    <cbc:AdditionalAccountID>6</cbc:AdditionalAccountID>
    <cac:Party>
      <cac:PartyName><cbc:Name></cbc:Name></cac:PartyName>
    </cac:Party>
  </cac:AccountingCustomerParty>
  <cac:PaymentTerms>
    <cbc:ID>FormaPago</cbc:ID>
    <cbc:PaymentMeansID>Credito</cbc:PaymentMeansID>
    <cbc:Amount currencyID="${this.comprobante.moneda}">${neto}</cbc:Amount>
    <cbc:PaymentDueDate>${this.comprobante.fechaVencimiento}</cbc:PaymentDueDate>
  </cac:PaymentTerms>
  <cac:PaymentTerms>
    <cbc:ID>FormaPago</cbc:ID>
    <cbc:PaymentMeansID>Cuota001</cbc:PaymentMeansID>
    <cbc:Amount currencyID="${this.comprobante.moneda}">${neto}</cbc:Amount>
    <cbc:PaymentDueDate>${this.comprobante.fechaVencimiento}</cbc:PaymentDueDate>
  </cac:PaymentTerms>
  <cac:TaxTotal>
    <cbc:TaxAmount currencyID="${this.comprobante.moneda}">${retencion}</cbc:TaxAmount>
    <cac:TaxSubtotal>
      <cbc:TaxableAmount currencyID="${this.comprobante.moneda}">${this.comprobante.total}</cbc:TaxableAmount>
      <cbc:TaxAmount currencyID="${this.comprobante.moneda}">${retencion}</cbc:TaxAmount>
      <cac:TaxCategory>
        <cbc:ID>A</cbc:ID>
        <cac:TaxScheme/>
      </cac:TaxCategory>
    </cac:TaxSubtotal>
  </cac:TaxTotal>
  <cac:LegalMonetaryTotal>
    <cbc:LineExtensionAmount currencyID="${this.comprobante.moneda}">0.00</cbc:LineExtensionAmount>
    <cbc:TaxExclusiveAmount currencyID="${this.comprobante.moneda}">0.00</cbc:TaxExclusiveAmount>
    <cbc:PayableAmount currencyID="${this.comprobante.moneda}">${neto}</cbc:PayableAmount>
  </cac:LegalMonetaryTotal>
  <cac:InvoiceLine>
    <cbc:ID>0001</cbc:ID>
    <cbc:InvoicedQuantity unitCode="ZZ">0.00</cbc:InvoicedQuantity>
    <cbc:LineExtensionAmount currencyID="${this.comprobante.moneda}">0.00</cbc:LineExtensionAmount>
    <cac:TaxTotal>
      <cbc:TaxAmount currencyID="${this.comprobante.moneda}">${retencion}</cbc:TaxAmount>
      <cac:TaxSubtotal>
        <cbc:TaxAmount currencyID="${this.comprobante.moneda}">${retencion}</cbc:TaxAmount>
        <cbc:Percent>8.00</cbc:Percent>
        <cac:TaxCategory>
          <cbc:ID>RET 4TA</cbc:ID>
          <cac:TaxScheme/>
        </cac:TaxCategory>
      </cac:TaxSubtotal>
    </cac:TaxTotal>
    <cac:Item>
      <cbc:Description>Descripción del servicio por honorarios</cbc:Description>
    </cac:Item>
    <cac:Price>
      <cbc:PriceAmount currencyID="${this.comprobante.moneda}">${this.comprobante.total}</cbc:PriceAmount>
    </cac:Price>
  </cac:InvoiceLine>
</Invoice>`;
  }
 
  private generarXMLNotaCredito(): string {
    return `<?xml version="1.0" encoding="UTF-8"?>
<CreditNote xmlns="urn:oasis:names:specification:ubl:schema:xsd:CreditNote-2"
    xmlns:cac="urn:oasis:names:specification:ubl:schema:xsd:CommonAggregateComponents-2"
    xmlns:cbc="urn:oasis:names:specification:ubl:schema:xsd:CommonBasicComponents-2"
    xmlns:ext="urn:oasis:names:specification:ubl:schema:xsd:CommonExtensionComponents-2"
    xmlns:ds="http://www.w3.org/2000/09/xmldsig#">
  <ext:UBLExtensions>
    <ext:UBLExtension>
      <ext:ExtensionContent>
        <ds:Signature Id="SF${this.comprobante.numeroComprobante}">
          <ds:SignedInfo>
            <ds:CanonicalizationMethod Algorithm="http://www.w3.org/TR/2001/REC-xml-c14n-20010315"/>
            <ds:SignatureMethod Algorithm="http://www.w3.org/2000/09/xmldsig#rsa-sha1"/>
            <ds:Reference URI="">
              <ds:Transforms>
                <ds:Transform Algorithm="http://www.w3.org/2000/09/xmldsig#enveloped-signature"/>
              </ds:Transforms>
              <ds:DigestMethod Algorithm="http://www.w3.org/2000/09/xmldsig#sha1"/>
              <ds:DigestValue></ds:DigestValue>
            </ds:Reference>
          </ds:SignedInfo>
          <ds:SignatureValue></ds:SignatureValue>
          <ds:KeyInfo><ds:X509Data><ds:X509Certificate></ds:X509Certificate></ds:X509Data></ds:KeyInfo>
        </ds:Signature>
      </ext:ExtensionContent>
    </ext:UBLExtension>
  </ext:UBLExtensions>
  <cbc:UBLVersionID>2.1</cbc:UBLVersionID>
  <cbc:CustomizationID>2.0</cbc:CustomizationID>
  <cbc:ID>${this.comprobante.numeroComprobante}</cbc:ID>
  <cbc:IssueDate>${this.comprobante.fechaEmision}</cbc:IssueDate>
  <cbc:DocumentCurrencyCode>${this.comprobante.moneda}</cbc:DocumentCurrencyCode>
  <!-- Motivo de la nota de crédito -->
  <cac:DiscrepancyResponse>
    <cbc:ReferenceID>${this.comprobante.numeroReferencia}</cbc:ReferenceID>
    <cbc:ResponseCode>07</cbc:ResponseCode>
    <cbc:Description><![CDATA[DEVOLUCIONES]]></cbc:Description>
  </cac:DiscrepancyResponse>
  <!-- Referencia al comprobante original -->
  <cac:BillingReference>
    <cac:InvoiceDocumentReference>
      <cbc:ID>${this.comprobante.numeroReferencia}</cbc:ID>
      <cbc:IssueDate>${this.comprobante.fechaEmision}</cbc:IssueDate>
      <cbc:DocumentTypeCode>01</cbc:DocumentTypeCode>
    </cac:InvoiceDocumentReference>
  </cac:BillingReference>
  <cac:Signature>
    <cbc:ID>SF${this.comprobante.numeroComprobante}</cbc:ID>
    <cac:SignatoryParty>
      <cac:PartyIdentification>
        <cbc:ID>${this.comprobante.ruc}</cbc:ID>
      </cac:PartyIdentification>
      <cac:PartyName><cbc:Name><![CDATA[SUNAT]]></cbc:Name></cac:PartyName>
    </cac:SignatoryParty>
    <cac:DigitalSignatureAttachment>
      <cac:ExternalReference><cbc:URI>SF${this.comprobante.numeroComprobante}</cbc:URI></cac:ExternalReference>
    </cac:DigitalSignatureAttachment>
  </cac:Signature>
  <cac:AccountingSupplierParty>
    <cac:Party>
      <cac:PartyIdentification>
        <cbc:ID schemeID="6">${this.comprobante.ruc}</cbc:ID>
      </cac:PartyIdentification>
      <cac:PartyLegalEntity>
        <cbc:RegistrationName><![CDATA[${this.comprobante.razonSocial}]]></cbc:RegistrationName>
      </cac:PartyLegalEntity>
    </cac:Party>
  </cac:AccountingSupplierParty>
  <cac:AccountingCustomerParty>
    <cac:Party>
      <cac:PartyIdentification>
        <cbc:ID schemeID="6"></cbc:ID>
      </cac:PartyIdentification>
      <cac:PartyLegalEntity>
        <cbc:RegistrationName><![CDATA[]]></cbc:RegistrationName>
      </cac:PartyLegalEntity>
    </cac:Party>
  </cac:AccountingCustomerParty>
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
    <cbc:TaxExclusiveAmount currencyID="${this.comprobante.moneda}">${this.comprobante.subtotal}</cbc:TaxExclusiveAmount>
    <cbc:TaxInclusiveAmount currencyID="${this.comprobante.moneda}">${this.comprobante.total}</cbc:TaxInclusiveAmount>
    <cbc:PayableAmount currencyID="${this.comprobante.moneda}">${this.comprobante.total}</cbc:PayableAmount>
  </cac:LegalMonetaryTotal>
  <cac:CreditNoteLine>
    <cbc:ID>1</cbc:ID>
    <cbc:CreditedQuantity unitCode="EA">1.00</cbc:CreditedQuantity>
    <cbc:LineExtensionAmount currencyID="${this.comprobante.moneda}">${this.comprobante.subtotal}</cbc:LineExtensionAmount>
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
      <cbc:Description><![CDATA[Descripción del concepto de la nota de crédito]]></cbc:Description>
    </cac:Item>
    <cac:Price>
      <cbc:PriceAmount currencyID="${this.comprobante.moneda}">${this.comprobante.subtotal}</cbc:PriceAmount>
    </cac:Price>
  </cac:CreditNoteLine>
</CreditNote>`;
  }
 
  private generarXMLNotaDebito(): string {
    return `<?xml version="1.0" encoding="UTF-8"?>
<DebitNote xmlns="urn:oasis:names:specification:ubl:schema:xsd:DebitNote-2"
    xmlns:cac="urn:oasis:names:specification:ubl:schema:xsd:CommonAggregateComponents-2"
    xmlns:cbc="urn:oasis:names:specification:ubl:schema:xsd:CommonBasicComponents-2"
    xmlns:ext="urn:oasis:names:specification:ubl:schema:xsd:CommonExtensionComponents-2"
    xmlns:ds="http://www.w3.org/2000/09/xmldsig#">
  <ext:UBLExtensions>
    <ext:UBLExtension>
      <ext:ExtensionContent>
        <ds:Signature Id="SF${this.comprobante.numeroComprobante}">
          <ds:SignedInfo>
            <ds:CanonicalizationMethod Algorithm="http://www.w3.org/TR/2001/REC-xml-c14n-20010315"/>
            <ds:SignatureMethod Algorithm="http://www.w3.org/2000/09/xmldsig#rsa-sha1"/>
            <ds:Reference URI="">
              <ds:Transforms>
                <ds:Transform Algorithm="http://www.w3.org/2000/09/xmldsig#enveloped-signature"/>
              </ds:Transforms>
              <ds:DigestMethod Algorithm="http://www.w3.org/2000/09/xmldsig#sha1"/>
              <ds:DigestValue></ds:DigestValue>
            </ds:Reference>
          </ds:SignedInfo>
          <ds:SignatureValue></ds:SignatureValue>
          <ds:KeyInfo><ds:X509Data><ds:X509Certificate></ds:X509Certificate></ds:X509Data></ds:KeyInfo>
        </ds:Signature>
      </ext:ExtensionContent>
    </ext:UBLExtension>
  </ext:UBLExtensions>
  <cbc:UBLVersionID>2.1</cbc:UBLVersionID>
  <cbc:CustomizationID>2.0</cbc:CustomizationID>
  <cbc:ID>${this.comprobante.numeroComprobante}</cbc:ID>
  <cbc:IssueDate>${this.comprobante.fechaEmision}</cbc:IssueDate>
  <cbc:DocumentCurrencyCode>${this.comprobante.moneda}</cbc:DocumentCurrencyCode>
  <!-- Motivo de la nota de débito -->
  <cac:DiscrepancyResponse>
    <cbc:ReferenceID>${this.comprobante.numeroReferencia}</cbc:ReferenceID>
    <cbc:ResponseCode>01</cbc:ResponseCode>
    <cbc:Description><![CDATA[INTERESES]]></cbc:Description>
  </cac:DiscrepancyResponse>
  <!-- Referencia al comprobante original -->
  <cac:BillingReference>
    <cac:InvoiceDocumentReference>
      <cbc:ID>${this.comprobante.numeroReferencia}</cbc:ID>
    </cac:InvoiceDocumentReference>
  </cac:BillingReference>
  <cac:Signature>
    <cbc:ID>SF${this.comprobante.numeroComprobante}</cbc:ID>
    <cac:SignatoryParty>
      <cac:PartyIdentification>
        <cbc:ID>${this.comprobante.ruc}</cbc:ID>
      </cac:PartyIdentification>
      <cac:PartyName><cbc:Name><![CDATA[SUNAT]]></cbc:Name></cac:PartyName>
    </cac:SignatoryParty>
    <cac:DigitalSignatureAttachment>
      <cac:ExternalReference><cbc:URI>SF${this.comprobante.numeroComprobante}</cbc:URI></cac:ExternalReference>
    </cac:DigitalSignatureAttachment>
  </cac:Signature>
  <cac:AccountingSupplierParty>
    <cac:Party>
      <cac:PartyIdentification>
        <cbc:ID schemeID="6">${this.comprobante.ruc}</cbc:ID>
      </cac:PartyIdentification>
      <cac:PartyLegalEntity>
        <cbc:RegistrationName><![CDATA[${this.comprobante.razonSocial}]]></cbc:RegistrationName>
      </cac:PartyLegalEntity>
    </cac:Party>
  </cac:AccountingSupplierParty>
  <cac:AccountingCustomerParty>
    <cac:Party>
      <cac:PartyIdentification>
        <cbc:ID schemeID="6"></cbc:ID>
      </cac:PartyIdentification>
      <cac:PartyLegalEntity>
        <cbc:RegistrationName><![CDATA[]]></cbc:RegistrationName>
      </cac:PartyLegalEntity>
    </cac:Party>
  </cac:AccountingCustomerParty>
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
  <!-- NOTA: Nota de Débito usa RequestedMonetaryTotal (NO LegalMonetaryTotal) -->
  <cac:RequestedMonetaryTotal>
    <cbc:LineExtensionAmount currencyID="${this.comprobante.moneda}">${this.comprobante.subtotal}</cbc:LineExtensionAmount>
    <cbc:TaxExclusiveAmount currencyID="${this.comprobante.moneda}">${this.comprobante.subtotal}</cbc:TaxExclusiveAmount>
    <cbc:TaxInclusiveAmount currencyID="${this.comprobante.moneda}">${this.comprobante.total}</cbc:TaxInclusiveAmount>
    <cbc:PayableAmount currencyID="${this.comprobante.moneda}">${this.comprobante.total}</cbc:PayableAmount>
  </cac:RequestedMonetaryTotal>
  <cac:DebitNoteLine>
    <cbc:ID>1</cbc:ID>
    <cbc:DebitedQuantity unitCode="EA">1.00</cbc:DebitedQuantity>
    <cbc:LineExtensionAmount currencyID="${this.comprobante.moneda}">${this.comprobante.subtotal}</cbc:LineExtensionAmount>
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
      <cbc:Description><![CDATA[Descripción del concepto de la nota de débito]]></cbc:Description>
    </cac:Item>
    <cac:Price>
      <cbc:PriceAmount currencyID="${this.comprobante.moneda}">${this.comprobante.subtotal}</cbc:PriceAmount>
    </cac:Price>
  </cac:DebitNoteLine>
</DebitNote>`;
  }


  getNombreComprobante(): string {
    if(this.comprobante.nombreArchivo.length > 0) {
      return this.comprobante.nombreArchivo;
    }

    let tipoNombre = this.tiposDocumentos.find(
      (tipo) => tipo.value === this.comprobante.tipoComprobante,
    );
    const nombre = tipoNombre ? tipoNombre.label : 'Comprobante';
    return nombre + ' - ' + this.comprobante.numeroComprobante;
  }

  generarNumeroComprobante(): void {
    if (!this.comprobante.tipoComprobante) {
      alert('Por favor, seleccione un tipo de comprobante.');
      return;
    }
    const seq = Math.floor(10000000 + Math.random() * 90000000).toString();
    const prefixes: Record<string, string> = {
      '01': 'F001',
      '02': 'RH01',
      '03': 'B001',
      '07': 'NC01',
      '08': 'ND01',
    };
    const prefix = prefixes[this.comprobante.tipoComprobante] ?? 'F001';
    this.comprobante.numeroComprobante = `${prefix}-${seq}`;
  }

  calcularTotales(): void {
    this.comprobante.igv = parseFloat(
      (this.comprobante.subtotal * 0.18).toFixed(2),
    );
    this.comprobante.total = parseFloat(
      (this.comprobante.subtotal + this.comprobante.igv).toFixed(2),
    );
  }

  calcularFechaVencimiento(): void {
    if (this.comprobante.fechaEmision && this.comprobante.terminosPago) {
      const fechaEmision = new Date(this.comprobante.fechaEmision);
      fechaEmision.setDate(
        fechaEmision.getDate() + this.comprobante.terminosPago,
      );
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
