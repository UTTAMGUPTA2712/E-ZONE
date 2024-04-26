/* eslint-disable new-cap */
import jsPDF from 'jspdf';

export const downloadPdf = async (name: string, element: HTMLElement) => {
    const report = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });
    const options = {
        top: 10,
        bottom: 10,
        left: 10,
        right: 10,
        html2canvas: {
            scale: 2.8
        }
    };
    report.html(element, options).then(() => {
        report.save(name);
    });
};
