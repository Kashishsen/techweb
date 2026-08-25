import jsPDF from 'jspdf';

export const generateSponsorshipProspectus = () => {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  // Background Dark Theme Header
  doc.setFillColor(8, 11, 17); // #080b11
  doc.rect(0, 0, 210, 297, 'F');

  // Cyan Accent Header Bar
  doc.setFillColor(0, 240, 255);
  doc.rect(0, 0, 210, 8, 'F');

  // Title
  doc.setTextColor(0, 240, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(26);
  doc.text('NIRVAN \'26', 20, 28);

  doc.setTextColor(255, 255, 255);
  doc.setFontSize(14);
  doc.text('GEHU ANNUAL TECHNICAL FESTIVAL', 20, 36);

  doc.setTextColor(168, 85, 247);
  doc.setFontSize(12);
  doc.text('"Where Ideas Become Innovation"', 20, 44);

  // Divider Line
  doc.setDrawColor(0, 240, 255);
  doc.setLineWidth(0.5);
  doc.line(20, 48, 190, 48);

  // Executive Summary
  doc.setTextColor(220, 225, 235);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.text('SPONSORSHIP PROSPECTUS & PARTNERSHIP PACKAGES', 20, 58);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  const summaryText = 
    'NIRVAN \'26 is the flagship annual technical fest of Graphic Era Hill University (GEHU Campus), ' +
    'bringing together over 2,000+ top engineering students, developers, designers, hackers, and tech enthusiasts. ' +
    'By partnering with NIRVAN \'26, your brand directly engages with future innovators and developers.';
  
  const splitSummary = doc.splitTextToSize(summaryText, 170);
  doc.text(splitSummary, 20, 66);

  // Event Key Highlights Box
  doc.setFillColor(15, 20, 34);
  doc.rect(20, 80, 170, 30, 'F');
  doc.setDrawColor(30, 41, 59);
  doc.rect(20, 80, 170, 30, 'S');

  doc.setTextColor(0, 240, 255);
  doc.setFontSize(11);
  doc.setFont('helvetica', 'bold');
  doc.text('2 DAYS OF INNOVATION', 30, 92);
  doc.text('2,000+ FOOTFALL', 80, 92);
  doc.text('15+ HIGH STAKES EVENTS', 135, 92);

  doc.setTextColor(200, 210, 225);
  doc.setFontSize(9);
  doc.setFont('helvetica', 'normal');
  doc.text('October 12-13, 2026', 30, 99);
  doc.text('Students & Developers', 80, 99);
  doc.text('₹1.5L+ Total Prize Pool', 135, 99);

  // Tier Comparison Table
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(13);
  doc.setFont('helvetica', 'bold');
  doc.text('SPONSORSHIP TIERS', 20, 122);

  // Table Headers
  doc.setFillColor(25, 35, 55);
  doc.rect(20, 126, 170, 10, 'F');
  doc.setTextColor(0, 240, 255);
  doc.setFontSize(9);
  doc.text('TIER', 25, 1325);
  doc.text('INVESTMENT', 65, 132.5);
  doc.text('KEY DELIVERABLES', 115, 132.5);

  // Title Sponsor Row
  doc.setFillColor(15, 20, 34);
  doc.rect(20, 136, 170, 20, 'F');
  doc.setTextColor(245, 158, 11); // Gold/Yellow
  doc.setFont('helvetica', 'bold');
  doc.text('TITLE SPONSOR', 25, 145);
  doc.setTextColor(255, 255, 255);
  doc.text('₹ 1,50,000', 65, 145);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(200, 210, 225);
  doc.text('• Exclusive Event Co-branding ("NIRVAN \'26 powered by [Brand]")', 115, 142);
  doc.text('• Keynote slot & VIP Panel Judging seat', 115, 147);
  doc.text('• Prime booth location & direct recruitment drive access', 115, 152);

  // Gold Sponsor Row
  doc.setFillColor(10, 15, 25);
  doc.rect(20, 156, 170, 20, 'F');
  doc.setTextColor(0, 240, 255); // Cyan
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.text('GOLD SPONSOR', 25, 165);
  doc.setTextColor(255, 255, 255);
  doc.text('₹ 75,000', 65, 165);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(200, 210, 225);
  doc.text('• Category track sponsorship (Hackathon or CTF naming rights)', 115, 162);
  doc.text('• Prominent logo placement on website, banners & certificates', 115, 167);
  doc.text('• Dedicated social media announcement post', 115, 172);

  // Community Partner Row
  doc.setFillColor(15, 20, 34);
  doc.rect(20, 176, 170, 20, 'F');
  doc.setTextColor(168, 85, 247); // Purple
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.text('COMMUNITY PARTNER', 25, 185);
  doc.setTextColor(255, 255, 255);
  doc.text('₹ 25,000 / In-Kind', 65, 185);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(200, 210, 225);
  doc.text('• Logo listing on official website sponsor wall', 115, 182);
  doc.text('• Swag distribution rights to hackathon participants', 115, 187);
  doc.text('• Community cross-promotion & shoutouts', 115, 192);

  // Contact Info Section
  doc.setDrawColor(0, 240, 255);
  doc.line(20, 205, 190, 205);

  doc.setTextColor(0, 240, 255);
  doc.setFontSize(12);
  doc.setFont('helvetica', 'bold');
  doc.text('BECOME A PARTNER TODAY', 20, 215);

  doc.setTextColor(220, 225, 235);
  doc.setFontSize(9);
  doc.setFont('helvetica', 'normal');
  doc.text('Email: nirvan@gehu.in  |  Phone: +91 1256489632  |  Venue: GEHU Campus, Dehradun', 20, 222);
  doc.text('Official Website: https://nirvan.gehu.ac.in', 20, 227);

  // Footer Accent
  doc.setFillColor(0, 240, 255);
  doc.rect(0, 290, 210, 7, 'F');

  // Save the PDF file
  doc.save('NIRVAN_26_Sponsorship_Prospectus.pdf');
};
