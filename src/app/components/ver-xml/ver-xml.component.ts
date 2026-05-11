import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-ver-xml',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './ver-xml.component.html',
  styleUrl: './ver-xml.component.css'
})
export class VerXMLComponent {
title = 'lector';
  comprobantes: any[] = [];
  comprobantes2: any[] = [];

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;

    if (input.files && input.files.length > 0) {
      Array.from(input.files).forEach((file) => {
        const fileName = file.name;
        const reader = new FileReader();

        reader.onload = () => {
          const xmlText = reader.result as string;
          this.parseXML2(xmlText, fileName); 
        };

        reader.readAsText(file);
      });
    }
  }


  // parseXML(xmlString: string, fileName: string) {
  //   parseString(xmlString, { explicitArray: false }, (err, result) => {
  //     if (err) {
  //       console.error('Error al parsear XML:', err);
  //       return;
  //     }
  //     try {
  //       const rootKey = Object.keys(result)[0];
  //       const xml = result[rootKey];
  //       const invoice = result['Invoice'];

  //       const ruc = this.getXmlValue(
  //         xml?.['cac:AccountingSupplierParty']?.['cac:Party']?.[
  //           'cac:PartyIdentification'
  //         ]?.['cbc:ID']
  //       );
  //       const razonSocial = this.getXmlValue(
  //         xml?.['cac:AccountingSupplierParty']?.['cac:Party']?.[
  //           'cac:PartyLegalEntity'
  //         ]?.['cbc:RegistrationName']
  //       );
  //       let tipoComprobante = this.getXmlValue(xml?.['cbc:InvoiceTypeCode']);

  //       if (!tipoComprobante) {
  //         tipoComprobante = this.getXmlValue(
  //           xml?.['cac:DiscrepancyResponse']?.['cbc:ResponseCode']
  //         );
  //       }

  //       const numeroComprobante = this.getXmlValue(xml?.['cbc:ID']);
  //       const fechaEmision = this.getXmlValue(xml?.['cbc:IssueDate']);
  //       let fechaVencimiento = this.getXmlValue(xml?.['cbc:DueDate']);

  //       if (!fechaVencimiento) {
  //         const paymentTerms = xml?.['cac:PaymentTerms'];

  //         if (Array.isArray(paymentTerms)) {
  //           const paymentDueTerm = paymentTerms.find(
  //             (pt: any) => pt?.['cbc:PaymentDueDate']
  //           );
  //           fechaVencimiento = this.getXmlValue(
  //             paymentDueTerm?.['cbc:PaymentDueDate']
  //           );
  //         } else if (paymentTerms && typeof paymentTerms === 'object') {
  //           fechaVencimiento = this.getXmlValue(
  //             paymentTerms['cbc:PaymentDueDate']
  //           );
  //         }
  //       }

  //       const moneda = this.getXmlValue(xml?.['cbc:DocumentCurrencyCode']);

  //       let subtotal = this.getXmlValue(
  //         xml?.['cac:LegalMonetaryTotal']?.['cbc:LineExtensionAmount']
  //       );

  //       if(!subtotal) {
  //         subtotal = this.getXmlValue(
  //         xml?.['cac:RequestedMonetaryTotal']?.['cbc:LineExtensionAmount']
  //       );
  //       }

  //       const igv = this.getXmlValue(xml?.['cac:TaxTotal']?.['cbc:TaxAmount']);
  //       let total = this.getXmlValue(
  //         xml?.['cac:LegalMonetaryTotal']?.['cbc:PayableAmount']
  //       );

  //       if(!total) {
  //         total = this.getXmlValue(
  //         xml?.['cac:RequestedMonetaryTotal']?.['cbc:PayableAmount']
  //       );
  //       }

  //       const comprobante = {
  //         fileName,
  //         ruc,
  //         razonSocial,
  //         tipoComprobante,
  //         numeroComprobante,
  //         fechaEmision,
  //         fechaVencimiento,
  //         moneda,
  //         subtotal,
  //         igv,
  //         total,
  //       };

  //       this.comprobantes.push(comprobante);
  //     } catch (e) {
  //       console.error('No se pudo encontrar el campo esperado.', e);
  //     }
  //   });
  // }

  // getXmlValue(node: any): string {
  //   return typeof node === 'string' ? node : node?._ || '';
  // }

  //   parseXML(xmlString: string, fileName: string) {
  //     try {
  //       const parser = new DOMParser();
  //       const xmlDoc = parser.parseFromString(xmlString, 'application/xml');

  //       console.log(xmlDoc)
  //       const getText = (tagName: string): string => {
  //         const element = xmlDoc.querySelector(tagName);
  //         return element?.textContent?.trim() || '';
  //       };
  //       console.log(getText)

  //       const getNestedText = (selectors: string[]): string => {
  //         let currentNode: Element | null = xmlDoc.documentElement;
  //         for (const selector of selectors) {
  //           if (!currentNode) break;
  //           currentNode = currentNode.querySelector(selector);
  //         }
  //         return currentNode?.textContent?.trim() || '';
  //       };
  //       console.log(getNestedText)

  //       const ruc = getNestedText([
  //         'cac\\:AccountingSupplierParty',
  //         'cac\\:Party',
  //         'cac\\:PartyIdentification',
  //         'cbc\\:ID',
  //       ]);

  //       console.log(ruc)

  //       const razonSocial = getNestedText([
  //         'cac\\:AccountingSupplierParty',
  //         'cac\\:Party',
  //         'cac\\:PartyLegalEntity',
  //         'cbc\\:RegistrationName',
  //       ]);

  //       let tipoComprobante = getText('cbc\\:InvoiceTypeCode');

  //       if (!tipoComprobante) {
  //         tipoComprobante = getNestedText([
  //           'cac\\:DiscrepancyResponse',
  //           'cbc\\:ResponseCode',
  //         ]);
  //       }

  //       const numeroComprobante = getText('cbc\\:ID');
  //       const fechaEmision = getText('cbc\\:IssueDate');
  //       let fechaVencimiento = getText('cbc\\:DueDate');

  //       if (!fechaVencimiento) {
  //         const paymentTerms = xmlDoc.querySelectorAll('cac\\:PaymentTerms');
  //         for (const pt of Array.from(paymentTerms)) {
  //           const dueDate = pt.querySelector('cbc\\:PaymentDueDate');
  //           if (dueDate) {
  //             fechaVencimiento = dueDate.textContent?.trim() || '';
  //             break;
  //           }
  //         }
  //       }

  //       const moneda = getText('cbc\\:DocumentCurrencyCode');

  //       let subtotal = getNestedText([
  //         'cac\\:LegalMonetaryTotal',
  //         'cbc\\:LineExtensionAmount',
  //       ]);

  //       if (!subtotal) {
  //         subtotal = getNestedText([
  //           'cac\\:RequestedMonetaryTotal',
  //           'cbc\\:LineExtensionAmount',
  //         ]);
  //       }

  //       const igv = getNestedText(['cac\\:TaxTotal', 'cbc\\:TaxAmount']);

  //       let total = getNestedText([
  //         'cac\\:LegalMonetaryTotal',
  //         'cbc\\:PayableAmount',
  //       ]);

  //       if (!total) {
  //         total = getNestedText([
  //           'cac\\:RequestedMonetaryTotal',
  //           'cbc\\:PayableAmount',
  //         ]);
  //       }

  //       const comprobante = {
  //         fileName,
  //         ruc,
  //         razonSocial,
  //         tipoComprobante,
  //         numeroComprobante,
  //         fechaEmision,
  //         fechaVencimiento,
  //         moneda,
  //         subtotal,
  //         igv,
  //         total,
  //       };

  //       this.comprobantes.push(comprobante);
  //     } catch (e) {
  //       console.error('Error al parsear XML con DOMParser:', e);
  //     }
  //   }
  // }

  parseXML2(xmlString: string, fileName: string) {
    try {
      const cleanedXmlString = xmlString
        .replace(/xmlns[^=]*="[^"]*"/g, '')
        .replace(/<[a-z]+:/g, '<')
        .replace(/<\/[a-z]+:/g, '</');

      const parser = new DOMParser();
      const xmlDoc = parser.parseFromString(
        cleanedXmlString,
        'application/xml'
      );

      const getText = (tagName: string): string => {
        const element = xmlDoc.querySelector(tagName);
        return element?.textContent?.trim() || '';
      };

      const getNestedText = (selectors: string[]): string => {
        let currentNode: Element | null = xmlDoc.documentElement;
        for (const selector of selectors) {
          if (!currentNode) break;
          currentNode = currentNode.querySelector(selector);
        }
        return currentNode?.textContent?.trim() || '';
      };

  
      const ruc = getNestedText([
        'AccountingSupplierParty',
        'Party',
        'PartyIdentification',
        'ID',
      ]);

      const razonSocial = getNestedText([
        'AccountingSupplierParty',
        'Party',
        'PartyLegalEntity',
        'RegistrationName',
      ]);


      let tipoComprobante = '';
      const rootTagName = xmlDoc.documentElement.tagName;

      if (rootTagName === 'DebitNote') {
        tipoComprobante = '08';
      } else if (rootTagName === 'CreditNote') {
        tipoComprobante = '07';
      } else {
        tipoComprobante = getText('InvoiceTypeCode');
        if (!tipoComprobante) {
          tipoComprobante = getNestedText([
            'DiscrepancyResponse',
            'ResponseCode',
          ]);
        }
      }
      
      const numeroComprobanteElement = xmlDoc.documentElement.querySelector(':scope > ID');
      const numeroComprobante = numeroComprobanteElement?.textContent?.trim() || '';

      const fechaEmision = getText('IssueDate');
      let fechaVencimiento = getText('DueDate');

      if (!fechaVencimiento) {
        const paymentTerms = xmlDoc.querySelectorAll('PaymentTerms');
        for (const pt of Array.from(paymentTerms)) {
          const dueDate = pt.querySelector('PaymentDueDate');
          if (dueDate) {
            fechaVencimiento = dueDate.textContent?.trim() || '';
            break;
          }
        }
      }

      const moneda = getText('DocumentCurrencyCode');

      let subtotal = getNestedText([
        'LegalMonetaryTotal',
        'LineExtensionAmount',
      ]);

      if (!subtotal) {
        subtotal = getNestedText([
          'RequestedMonetaryTotal',
          'LineExtensionAmount',
        ]);
      }

      const igv = getNestedText(['TaxTotal', 'TaxAmount']);

      let total = getNestedText(['LegalMonetaryTotal', 'PayableAmount']);

      if (!total) {
        total = getNestedText(['RequestedMonetaryTotal', 'PayableAmount']);
      }

      const comprobante = {
        fileName,
        ruc,
        razonSocial,
        tipoComprobante,
        numeroComprobante,
        fechaEmision,
        fechaVencimiento,
        moneda,
        subtotal,
        igv,
        total,
      };

      this.comprobantes2.push(comprobante);
    } catch (e) {
      console.error('Error al parsear XML con DOMParser:', e);
    }
  }
 
  fileContent: string = '';

  onFileSelected2(event: Event): void {
        const input = event.target as HTMLInputElement;
        if (input.files && input.files.length > 0) {
          const file = input.files[0];
          const reader = new FileReader();

          reader.onload = () => {
            this.fileContent = reader.result as string;
          };

          // numero factura ===> <cbc:ID>\b[A-Z]\d{3,5}-\d{8}\b<\/cbc:ID>

          reader.readAsText(file);
        }
      }
    

}
