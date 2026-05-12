import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { DocumentPaymentXML as xmlNS } from '../constantes';

@Component({
  selector: 'app-ver-xml',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './ver-xml.component.html',
  styleUrl: './ver-xml.component.css',
})
export class VerXMLComponent {
  title = 'lector';
  comprobantes: any[] = [];

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;

    if (input.files && input.files.length > 0) {
      Array.from(input.files).forEach((file) => {
        const fileName = file.name;
        const reader = new FileReader();

        reader.onload = () => {
          const xmlText = reader.result as string;
          this.parseXML(xmlText, fileName);
        };

        reader.readAsText(file);
      });
    }
  }

  parseXML(xmlString: string, fileName: string): any {
    try {
      const parser = new DOMParser();
      const xmlDoc = parser.parseFromString(xmlString, 'application/xml');

      let ruc: string = '',
        assignmentReference: string = '',
        subtotal: string,
        total: string,
        fileReceiptType: string,
        companyName: string = '';

      fileReceiptType = '';
      const rootTagName = xmlDoc.documentElement.tagName;

      if (rootTagName.includes('DebitNote')) {
        fileReceiptType = '08';
      } else if (rootTagName.includes('CreditNote')) {
        fileReceiptType = '07';
      } else {
        ruc = this.getXmlNodeText(xmlDoc, [
          { nodeNS: xmlNS.cacNS, nodeName: 'AccountingSupplierParty' },
          { nodeNS: xmlNS.cacNS, nodeName: 'Party' },
          { nodeNS: xmlNS.cacNS, nodeName: 'PartyIdentification' },
          { nodeNS: xmlNS.cbcNS, nodeName: 'ID' },
        ]);

        if (!ruc) {
          ruc = this.getXmlNodeText(xmlDoc, [
            { nodeNS: xmlNS.cacNS, nodeName: 'AccountingSupplierParty' },
            { nodeNS: xmlNS.cbcNS, nodeName: 'CustomerAssignedAccountID' },
          ]);
        }
        if (
          ruc.startsWith('10') &&
          (xmlString.includes('RET 4TA') || xmlString.includes('4TA'))
        ) {
          fileReceiptType = '02';
        } else if (ruc.startsWith('20')) {
          fileReceiptType = '01';
        }
      }

      switch (fileReceiptType) {
        case '02':
          total = this.getXmlNodeText(xmlDoc, [
            { nodeNS: xmlNS.cacNS, nodeName: 'LegalMonetaryTotal' },
            { nodeNS: xmlNS.cbcNS, nodeName: 'PayableAmount' },
          ]);
          companyName = this.getXmlNodeText(xmlDoc, [
            { nodeNS: xmlNS.cacNS, nodeName: 'AccountingSupplierParty' },
            { nodeNS: xmlNS.cacNS, nodeName: 'Party' },
            { nodeNS: xmlNS.cacNS, nodeName: 'PartyName' },
          ]);
          break;
        case '08':
          total = this.getXmlNodeText(xmlDoc, [
            { nodeNS: xmlNS.cacNS, nodeName: 'RequestedMonetaryTotal' },
            { nodeNS: xmlNS.cbcNS, nodeName: 'PayableAmount' },
          ]);
          break;
        case '07':
          total = this.getXmlNodeText(xmlDoc, [
            { nodeNS: xmlNS.cacNS, nodeName: 'LegalMonetaryTotal' },
            { nodeNS: xmlNS.cbcNS, nodeName: 'PayableAmount' },
          ]);
          break;
        default:
          total = this.getXmlNodeText(xmlDoc, [
            { nodeNS: xmlNS.cacNS, nodeName: 'LegalMonetaryTotal' },
            { nodeNS: xmlNS.cbcNS, nodeName: 'PayableAmount' },
          ]);
          break;
      }
      if (fileReceiptType != '02') {
        companyName = this.getXmlNodeText(xmlDoc, [
          { nodeNS: xmlNS.cacNS, nodeName: 'AccountingSupplierParty' },
          { nodeNS: xmlNS.cacNS, nodeName: 'Party' },
          { nodeNS: xmlNS.cacNS, nodeName: 'PartyLegalEntity' },
          { nodeNS: xmlNS.cbcNS, nodeName: 'RegistrationName' },
        ]);
      }
      const receiptNumber = this.getXmlNodeText(xmlDoc, [
        { nodeNS: xmlNS.cbcNS, nodeName: 'ID' },
      ]);
      const issueDate = this.getXmlNodeText(xmlDoc, [
        { nodeNS: xmlNS.cbcNS, nodeName: 'IssueDate' },
      ]);

      let currency = this.getXmlNodeText(xmlDoc, [
        { nodeNS: xmlNS.cbcNS, nodeName: 'DocumentCurrencyCode' },
      ]);

      if (fileReceiptType == '02') {
        currency = this.getXmlNodeAttr(
          xmlDoc,
          [
            { nodeNS: xmlNS.cacNS, nodeName: 'TaxTotal' },
            { nodeNS: xmlNS.cbcNS, nodeName: 'TaxAmount' },
          ],
          'currencyID',
        );
      }

      let dueDate = this.getXmlNodeText(xmlDoc, [
        { nodeNS: xmlNS.cbcNS, nodeName: 'DueDate' },
      ]);

      if (!dueDate) {
        const paymentTerms = xmlDoc.querySelectorAll('PaymentTerms');
        for (const pt of Array.from(paymentTerms)) {
          const dueDates = pt.querySelector('PaymentDueDate');
          if (dueDates) {
            dueDate = dueDates.textContent?.trim() || '';
            break;
          }
        }
      }

      if (fileReceiptType == '08' || fileReceiptType == '07') {
        assignmentReference = this.getXmlNodeText(xmlDoc, [
          { nodeNS: xmlNS.cacNS, nodeName: 'BillingReference' },
          { nodeNS: xmlNS.cacNS, nodeName: 'InvoiceDocumentReference' },
          { nodeNS: xmlNS.cbcNS, nodeName: 'ID' },
        ]);
      }

      if (fileReceiptType == '08') {
        subtotal = this.getXmlNodeText(xmlDoc, [
          { nodeNS: xmlNS.cacNS, nodeName: 'RequestedMonetaryTotal' },
          { nodeNS: xmlNS.cbcNS, nodeName: 'PayableAmount' },
        ]);
      }
      if (fileReceiptType == '02') {
        subtotal = this.getXmlNodeText(xmlDoc, [
          { nodeNS: xmlNS.cacNS, nodeName: 'TaxTotal' },
          { nodeNS: xmlNS.cacNS, nodeName: 'TaxSubtotal' },
          { nodeNS: xmlNS.cbcNS, nodeName: 'TaxableAmount' },
        ]);
      } else {
        subtotal = this.getXmlNodeText(xmlDoc, [
          { nodeNS: xmlNS.cacNS, nodeName: 'LegalMonetaryTotal' },
          { nodeNS: xmlNS.cbcNS, nodeName: 'LineExtensionAmount' },
        ]);
      }

      const igv = this.getXmlNodeText(xmlDoc, [
        { nodeNS: xmlNS.cacNS, nodeName: 'TaxTotal' },
        { nodeNS: xmlNS.cbcNS, nodeName: 'TaxAmount' },
      ]);

      if (fileReceiptType != '02') {
        ruc = this.getXmlNodeText(xmlDoc, [
          { nodeNS: xmlNS.cacNS, nodeName: 'AccountingSupplierParty' },
          { nodeNS: xmlNS.cacNS, nodeName: 'Party' },
          { nodeNS: xmlNS.cacNS, nodeName: 'PartyIdentification' },
          { nodeNS: xmlNS.cbcNS, nodeName: 'ID' },
        ]);
      }

      const comprobante = {
        fileName,
        ruc,
        companyName,
        receiptType: fileReceiptType,
        receiptNumber,
        assignmentReference,
        issueDate,
        dueDate,
        currency,
        subtotal,
        igv,
        total,
      };
      this.comprobantes.push(comprobante);
    } catch (e) {
      console.error('Error al parsear XML con DOMParser:', e);
    }
  }

  getXmlNodeText(
    xmlDoc: Document,
    nodes: { nodeNS: string; nodeName: string }[],
  ): string {
    let childNode: Element | null = xmlDoc.documentElement;

    for (const itemNode of nodes) {
      const children: Element[] = Array.from(childNode.children);

      const found = children.find(
        (el) =>
          el.localName === itemNode.nodeName &&
          el.namespaceURI === itemNode.nodeNS,
      );

      if (!found) return '';
      childNode = found;
    }

    return childNode?.textContent?.trim() ?? '';
  }

  getXmlNodeAttr(
    xmlDoc: Document,
    nodes: { nodeNS: string; nodeName: string }[],
    attribute: string,
  ): string {
    let childNode: Element | null = xmlDoc.documentElement;

    for (const itemNode of nodes) {
      const children: Element[] = Array.from(childNode.children);

      const found = children.find(
        (el) =>
          el.localName === itemNode.nodeName &&
          el.namespaceURI === itemNode.nodeNS,
      );

      if (!found) return '';
      childNode = found;
    }

    return childNode?.attributes.getNamedItem(attribute)?.value?.trim() ?? '';
  }

  parseXMLLEgacy(xmlString: string, fileName: string) {
    try {
      const cleanedXmlString = xmlString
        .replace(/xmlns[^=]*="[^"]*"/g, '')
        .replace(/<[a-z]+:/g, '<')
        .replace(/<\/[a-z]+:/g, '</');

      const parser = new DOMParser();
      const xmlDoc = parser.parseFromString(
        cleanedXmlString,
        'application/xml',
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

      const numeroComprobanteElement =
        xmlDoc.documentElement.querySelector(':scope > ID');
      const numeroComprobante =
        numeroComprobanteElement?.textContent?.trim() || '';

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

      this.comprobantes.push(comprobante);
    } catch (e) {
      console.error('Error al parsear XML con DOMParser:', e);
    }
  }
}
