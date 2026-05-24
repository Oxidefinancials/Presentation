import jsPDF from 'jspdf';
import * as htmlToImage from 'html-to-image';

export const exportToPdf = async (slidesContent: any[]) => {
  const pdf = new jsPDF({
    orientation: 'landscape',
    unit: 'px',
    format: [1280, 720]
  });

  const slideElements = document.querySelectorAll('.slide-hidden-for-print');
  
  if (slideElements.length === 0) {
    console.error('No slide elements found for PDF export.');
    return;
  }

  for (let i = 0; i < slideElements.length; i++) {
    const slideEl = slideElements[i] as HTMLElement;
    
    try {
      // html-to-image handles oklch and modern CSS much better than html2canvas
      const dataUrl = await htmlToImage.toJpeg(slideEl, {
        quality: 0.95,
        pixelRatio: 2, // Equivalent to scale in html2canvas
        backgroundColor: slidesContent[i].background === 'green' ? '#014D38' : 
                        slidesContent[i].background === 'soft-green' ? '#F3FAF5' : '#FFFFFF'
      });
      
      if (i > 0) {
        pdf.addPage([1280, 720], 'landscape');
      }
      
      pdf.addImage(dataUrl, 'JPEG', 0, 0, 1280, 720);
    } catch (err) {
      console.error(`Failed to capture slide ${i + 1}:`, err);
    }
  }

  pdf.save('Gace_Enterprises_Pitch_Deck.pdf');
};
