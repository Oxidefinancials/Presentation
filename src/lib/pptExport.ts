import pptxgen from "pptxgenjs";

// Brand Colors
const PRIMARY_GREEN = "014D38";
const SECONDARY_GREEN = "1B7A4B";
const ACCENT_GOLD = "F5B400";
const SOFT_GREEN = "F3FAF5";
const DARK_TEXT = "10241C";
const WHITE = "FFFFFF";

export const exportToPptx = async (slidesContent: any[]) => {
  const pptx = new pptxgen();
  pptx.layout = "LAYOUT_WIDE";
  pptx.defineLayout({ name: "GACE_WIDE", width: 13.33, height: 7.5 });
  pptx.layout = "GACE_WIDE";
  
  pptx.author = "Gace Enterprises Limited";
  pptx.subject = "Business Presentation";

  slidesContent.forEach((slideData, index) => {
    const slide = pptx.addSlide();
    
    // Background handling
    if (slideData.background === 'green') {
      slide.background = { color: PRIMARY_GREEN };
    } else if (slideData.background === 'soft-green') {
      slide.background = { color: SOFT_GREEN };
    } else {
      slide.background = { color: WHITE };
    }

    const textColor = slideData.background === 'green' ? WHITE : PRIMARY_GREEN;
    const bodyColor = slideData.background === 'green' ? "E0E0E0" : DARK_TEXT;

    // Header Title and Accent Bar
    if (slideData.title) {
      slide.addText(slideData.title, {
        x: 0.5,
        y: 0.4,
        w: "90%",
        fontSize: 32,
        bold: true,
        color: textColor,
        fontFace: "Lato",
      });
      
      slide.addShape(pptx.ShapeType.rect, {
        x: 0.5,
        y: 1.0,
        w: 1.2,
        h: 0.08,
        fill: { color: ACCENT_GOLD }
      });
    }

    // Slide specific layouts based on index
    switch (index) {
      case 0: // Cover Slide
        slide.addText("Gace Enterprises Limited", {
          x: 0, y: 2.8, w: "100%", align: "center", fontSize: 54, bold: true, color: PRIMARY_GREEN, fontFace: "Lato"
        });
        slide.addShape(pptx.ShapeType.rect, {
          x: 4.5, y: 3.9, w: 4.3, h: 0.12, fill: { color: ACCENT_GOLD }
        });
        slide.addText("Empowering Farmers. Financing Agriculture. Feeding Nigeria.", {
          x: 0, y: 4.6, w: "100%", align: "center", fontSize: 24, color: SECONDARY_GREEN, fontFace: "Lato"
        });
        // Abstract pattern (circles)
        slide.addShape(pptx.ShapeType.rect, { x: 11, y: 5, w: 4, h: 4, fill: { color: PRIMARY_GREEN, transparency: 90 } });
        slide.addShape(pptx.ShapeType.ellipse, { x: 11.5, y: 5.5, w: 3, h: 3, fill: { color: PRIMARY_GREEN, transparency: 85 } });
        break;

      case 1: // The Food Security Challenge (3 Cards)
        const challengeItems = [
          { t: "Low Productivity", d: "Traditional farming methods lead to yields far below global averages." },
          { t: "Limited Finance", d: "Smallholders lack access to credit and investment to scale their operations." },
          { t: "Weak Infrastructure", d: "Poor storage and distribution networks result in high post-harvest losses." }
        ];
        challengeItems.forEach((item, i) => {
          const xPos = 0.5 + (i * 4.3);
          // Card Bg
          slide.addShape(pptx.ShapeType.rect, { x: xPos, y: 1.8, w: 3.8, h: 4.2, fill: { color: WHITE }, line: { color: "EFEFEF", width: 1 } });
          // Icon Box
          slide.addShape(pptx.ShapeType.rect, { x: xPos + 0.3, y: 2.1, w: 0.8, h: 0.8, fill: { color: PRIMARY_GREEN } });
          slide.addText(item.t, { x: xPos + 0.3, y: 3.1, w: 3.2, fontSize: 18, bold: true, color: PRIMARY_GREEN });
          slide.addText(item.d, { x: xPos + 0.3, y: 3.6, w: 3.2, fontSize: 13, color: DARK_TEXT });
        });
        break;

      case 2: // The Farmer Reality (2 Column)
        slide.addText("70%+", { x: 0.5, y: 1.8, w: 3, fontSize: 44, bold: true, color: PRIMARY_GREEN });
        slide.addText("Of Nigeria’s food is produced by local farmers, yet many lack support.", { x: 0.5, y: 2.8, w: 5, fontSize: 18, color: DARK_TEXT });
        const realityPoints = [
          "Reliance on traditional methods",
          "Limited access to high-quality inputs",
          "Weak integration with formal markets",
          "Lack of affordable credit",
          "Vulnerability to climate via rain-fed farming"
        ];
        realityPoints.forEach((p, i) => {
          slide.addText(`• ${p}`, { x: 0.7, y: 4.0 + (i * 0.45), w: 5, fontSize: 13, color: DARK_TEXT, fontFace: "Lato" });
        });
        // Side highlight
        slide.addShape(pptx.ShapeType.roundRect, { x: 7.2, y: 1.8, w: 5.5, h: 4.8, fill: { color: SOFT_GREEN }, rectRadius: 0.1 });
        slide.addText("Current Sector Gaps:", { x: 7.7, y: 2.3, fontSize: 20, bold: true, color: PRIMARY_GREEN });
        
        slide.addShape(pptx.ShapeType.rect, { x: 7.7, y: 3.1, w: 2.1, h: 2.2, fill: { color: PRIMARY_GREEN } });
        slide.addText("-40%", { x: 7.7, y: 3.5, w: 2.1, align: "center", fontSize: 28, bold: true, color: WHITE });
        slide.addText("Yield Gap", { x: 7.7, y: 4.5, w: 2.1, align: "center", fontSize: 10, color: WHITE, bold: true });
        
        slide.addShape(pptx.ShapeType.rect, { x: 10.1, y: 3.1, w: 2.1, h: 2.2, fill: { color: ACCENT_GOLD } });
        slide.addText("85%", { x: 10.1, y: 3.5, w: 2.1, align: "center", fontSize: 28, bold: true, color: PRIMARY_GREEN });
        slide.addText("Credit Gap", { x: 10.1, y: 4.5, w: 2.1, align: "center", fontSize: 10, color: PRIMARY_GREEN, bold: true });
        break;

      case 3: // Our Purpose (Mission/Vision)
        // Mission Card
        slide.addShape(pptx.ShapeType.rect, { x: 0.5, y: 2.5, w: 6.0, h: 3.5, fill: { color: WHITE }, line: { color: PRIMARY_GREEN, width: 2 } });
        slide.addShape(pptx.ShapeType.rect, { x: 0.5, y: 2.5, w: 0.15, h: 3.5, fill: { color: PRIMARY_GREEN } });
        slide.addText("MISSION", { x: 0.8, y: 2.8, fontSize: 14, color: SECONDARY_GREEN, bold: true, fontFace: "Lato" });
        slide.addText("To empower Nigerian farmers with modern agricultural knowledge, access to finance, and market opportunities that increase productivity, improve livelihoods, and strengthen food security.", { 
          x: 0.8, y: 3.3, w: 5.4, fontSize: 18, color: DARK_TEXT, fontFace: "Lato", valign: "top" 
        });
        
        // Vision Card
        slide.addShape(pptx.ShapeType.rect, { x: 6.8, y: 2.5, w: 6.0, h: 3.5, fill: { color: WHITE }, line: { color: "EFEFEF", width: 1 } });
        slide.addShape(pptx.ShapeType.rect, { x: 6.8, y: 2.5, w: 0.15, h: 3.5, fill: { color: ACCENT_GOLD } });
        slide.addText("VISION", { x: 7.1, y: 2.8, fontSize: 14, color: PRIMARY_GREEN, bold: true, fontFace: "Lato" });
        slide.addText("To become a trusted agricultural development and investment platform driving food security across Nigeria.", { 
          x: 7.1, y: 3.3, w: 5.4, fontSize: 20, color: DARK_TEXT, fontFace: "Lato", valign: "top" 
        });
        break;

      case 4: // Ecosystem (Circular)
        slide.addShape(pptx.ShapeType.ellipse, { x: 4.5, y: 1.8, w: 4.3, h: 4.3, fill: { color: PRIMARY_GREEN } });
        slide.addText("GACE", { x: 4.5, y: 3.6, w: 4.3, align: "center", fontSize: 28, bold: true, color: WHITE, fontFace: "Lato" });
        slide.addText("Central Platform", { x: 4.5, y: 4.2, w: 4.3, align: "center", fontSize: 10, color: ACCENT_GOLD, bold: true, fontFace: "Lato" });

        const pillars = [
          { t: "Farmer Training", x: 6.65, y: 0.9 },
          { t: "Access to Finance", x: 10.3, y: 3.95 },
          { t: "Market Access", x: 6.65, y: 7.0 },
          { t: "Investor Linkage", x: 3.0, y: 3.95 }
        ];
        pillars.forEach(p => {
          // Connector lines (diagonal to center)
          const centerX = 6.65;
          const centerY = 3.95;
          
          // Safer line calculation: pptx prefers positive w/h for lines
          // Line from (p.x, p.y) to (centerX, centerY)
          const lineX = Math.min(p.x, centerX);
          const lineY = Math.min(p.y, centerY);
          const lineW = Math.max(0.01, Math.abs(centerX - p.x));
          const lineH = Math.max(0.01, Math.abs(centerY - p.y));
          
          slide.addShape(pptx.ShapeType.line, { 
            x: lineX, 
            y: lineY, 
            w: lineW, 
            h: lineH, 
            line: { color: ACCENT_GOLD, width: 1.5, dashType: 'dash' },
            flipH: p.x > centerX,
            flipV: p.y > centerY
          });

          slide.addShape(pptx.ShapeType.roundRect, { x: p.x - 1, y: p.y - 0.4, w: 2, h: 0.8, fill: { color: WHITE }, line: { color: SOFT_GREEN, width: 2 } });
          slide.addText(p.t, { x: p.x - 1, y: p.y - 0.4, w: 2, h: 0.8, align: "center", valign: "middle", fontSize: 12, bold: true, color: PRIMARY_GREEN, fontFace: "Lato" });
        });
        break;

      case 5: // Business Model Grid
        const modelItems = [
          { t: "Training & Advisory", d: "Technical knowledge services." },
          { t: "Finance Facilitation", d: "Processing for farmer credit." },
          { t: "Investment Structuring", d: "Revenue from fund management." },
          { t: "Input Distribution", d: "Margins on seed/fert sales." },
          { t: "Market Linkage", d: "Commissions on bulk sales." },
          { t: "Partnerships & Grants", d: "Implementation funding." }
        ];
        modelItems.forEach((item, i) => {
          const row = Math.floor(i / 3);
          const col = i % 3;
          const xPos = 0.5 + (col * 4.2);
          const yPos = 1.8 + (row * 2.3);
          slide.addShape(pptx.ShapeType.roundRect, { x: xPos, y: yPos, w: 3.8, h: 1.8, fill: { color: WHITE }, line: { color: SOFT_GREEN, width: 1 } });
          slide.addShape(pptx.ShapeType.rect, { x: xPos + 0.2, y: yPos + 0.2, w: 0.5, h: 0.5, fill: { color: SOFT_GREEN } });
          slide.addText(item.t, { x: xPos + 0.8, y: yPos + 0.3, w: 2.8, fontSize: 14, bold: true, color: PRIMARY_GREEN });
          slide.addText(item.d, { x: xPos + 0.8, y: yPos + 0.7, w: 2.8, fontSize: 11, color: DARK_TEXT });
        });
        break;

      case 6: // Target Customers (3 Cards)
        const targets = [
          { t: "Farmers", l: ["Smallholders", "Cooperatives", "Youth & Women", "Emerging Medium-scale"] },
          { t: "Investors", l: ["Retail", "Diaspora", "Impact Funds", "Corporates"] },
          { t: "Partners", l: ["Banks", "Input Suppliers", "NGOs", "Govt Agencies"] }
        ];
        targets.forEach((item, i) => {
          const xPos = 0.5 + (i * 4.3);
          slide.addShape(pptx.ShapeType.rect, { x: xPos, y: 1.8, w: 3.8, h: 4.2, fill: { color: WHITE }, line: { color: "EFEFEF", width: 1 } });
          slide.addText(item.t, { x: xPos + 0.3, y: 2.1, w: 3.2, fontSize: 20, bold: true, color: PRIMARY_GREEN, fontFace: "Lato" });
          item.l.forEach((point, j) => {
            slide.addText(`• ${point}`, { x: xPos + 0.3, y: 3.0 + (j * 0.45), w: 3.2, fontSize: 13, color: DARK_TEXT, fontFace: "Lato" });
          });
        });
        break;

      case 7: // Value Proposition (Table)
        const rows = [
          [{ text: "Farmers" }, { text: "Higher yields, scientific knowledge, finance access, reliable market linkage." }],
          [{ text: "Investors" }, { text: "Vetted agricultural projects, transparent reporting, impact-driven returns." }],
          [{ text: "Financial Inst." }, { text: "Verified farmer data, reduced lending risk, structured repayment systems." }],
          [{ text: "Buyers" }, { text: "Reliable year-round supply, quality produce, organized farmer clusters." }]
        ];
        slide.addTable(
          [[{ text: "Stakeholder" }, { text: "The Gace Value" }], ...rows],
          { 
            x: 0.5, y: 1.8, w: 12.3, 
            border: { color: "EFEFEF" }, 
            fill: { color: WHITE }, 
            fontSize: 14, 
            color: DARK_TEXT,
            fontFace: "Lato",
            autoPage: true,
            colW: [3, 9.3],
            rowH: 0.6
          }
        );
        break;

      case 8: // Market Opportunity (4 Metric Cards)
        const marketMetrics = [
          { l: "Market Size", v: "200M+" },
          { l: "Produced Locally", v: "70%+" },
          { l: "Farmer Support", v: "Low" },
          { l: "Demand Gap", v: "High" }
        ];
        marketMetrics.forEach((m, i) => {
          const xPos = 0.5 + (i * 3.2);
          slide.addShape(pptx.ShapeType.rect, { x: xPos, y: 1.8, w: 2.8, h: 2.2, fill: { color: WHITE }, line: { color: SOFT_GREEN, width: 2 } });
          slide.addText(m.v, { x: xPos, y: 2.3, w: 2.8, fontSize: 24, bold: true, color: PRIMARY_GREEN, align: "center" });
          slide.addText(m.l, { x: xPos, y: 3.3, w: 2.8, fontSize: 10, color: "777777", align: "center", bold: true });
        });
        slide.addText("Nigeria has a large and growing food market needing structured support.", { x: 0.5, y: 4.5, w: 12, fontSize: 16, color: DARK_TEXT, bold: true });
        slide.addText("Demand for local production is increasing; investors need credible access.", { x: 0.5, y: 5.1, w: 12, fontSize: 16, color: DARK_TEXT, bold: true });
        break;

      case 9: // Go-to-Market (Phases)
        const gtmPhases = [
          { t: "Phase 1: Pilot", items: ["Select clusters", "Register 500 farmers", "Initial training"] },
          { t: "Phase 2: Validate", items: ["Measure yield", "First farmer financing", "Off-taker linkage"] },
          { t: "Phase 3: Scale", items: ["Expand LGAs", "Digital Platform", "Growth Partners"] }
        ];
        slide.addShape(pptx.ShapeType.line, { x: 0.5, y: 2.2, w: 12.3, h: 0, line: { color: PRIMARY_GREEN, width: 3 } });
        gtmPhases.forEach((p, i) => {
          const xPos = 0.5 + (i * 4.3);
          slide.addShape(pptx.ShapeType.ellipse, { x: xPos, y: 2.0, w: 0.4, h: 0.4, fill: { color: ACCENT_GOLD } });
          slide.addText(p.t, { x: xPos, y: 2.6, w: 3.5, fontSize: 20, bold: true, color: PRIMARY_GREEN });
          p.items.forEach((item, j) => {
            slide.addText(`> ${item}`, { x: xPos, y: 3.3 + (j * 0.45), w: 3.5, fontSize: 12, color: DARK_TEXT });
          });
        });
        break;

      case 10: // Impact Metrics
        const impactGrid = [
          { l: "Farmers Registered", v: "5,000+" },
          { l: "Yield Increase %", v: "35%+" },
          { l: "Farmers Trained", v: "3,500+" },
          { l: "Produce Sold", v: "1,500T+" },
          { l: "Finance Facilitated", v: "₦50M+" },
          { l: "Investors Joined", v: "200+" },
          { l: "Hectares Improved", v: "2,000+" },
          { l: "Jobs Created", v: "150+" }
        ];
        impactGrid.forEach((item, i) => {
          const row = Math.floor(i / 2);
          const col = i % 2;
          const xPos = 0.5 + (col * 6.5);
          const yPos = 1.8 + (row * 1.1);
          slide.addShape(pptx.ShapeType.rect, { x: xPos, y: yPos, w: 5.8, h: 0.9, fill: { color: WHITE }, line: { color: SOFT_GREEN, width: 1 } });
          slide.addText(item.l, { x: xPos + 0.3, y: yPos + 0.25, fontSize: 14, bold: true, color: PRIMARY_GREEN, fontFace: "Lato" });
          slide.addText(item.v, { x: xPos + 4.5, y: yPos + 0.25, fontSize: 14, bold: true, color: SECONDARY_GREEN, align: "right", fontFace: "Lato" });
        });
        break;

      case 11: // Competitive Advantage
        const advantages = [
          "Local farmer-centered approach with deep empathy",
          "Integrated support model covering all farmer needs",
          "Trust-based community engagement & verification",
          "Unique investor linkage for agricultural projects",
          "Practical, field-based technical training curriculum"
        ];
        advantages.forEach((adv, i) => {
          slide.addShape(pptx.ShapeType.rect, { x: 0.5, y: 1.8 + (i * 0.9), w: 6.0, h: 0.7, fill: { color: WHITE }, line: { color: "EFEFEF" } });
          slide.addText(`• ${adv}`, { x: 0.7, y: 1.8 + (i * 0.9), w: 5.6, h: 0.7, fontSize: 13, bold: true, color: DARK_TEXT, valign: "middle" });
        });
        slide.addShape(pptx.ShapeType.rect, { x: 7.0, y: 1.8, w: 5.8, h: 4.8, fill: { color: PRIMARY_GREEN } });
        slide.addText("Strategic Execution", { x: 7.5, y: 2.5, w: 4.8, fontSize: 24, bold: true, color: ACCENT_GOLD, align: "center" });
        slide.addText("Operating at the cluster level, ensuring capital and knowledge reaches the actual soil.", { x: 7.5, y: 3.5, w: 4.8, fontSize: 16, color: WHITE, align: "center" });
        break;

      case 12: // Roadmap
        const roadmapPoints = [
          { m: "M1-2", t: "Setup" },
          { m: "M3-4", t: "Farmers" },
          { m: "M5-6", t: "Training" },
          { m: "M7-8", t: "Projects" },
          { m: "M9-10", t: "Markets" },
          { m: "M11-12", t: "Scale" }
        ];
        slide.addShape(pptx.ShapeType.line, { x: 0.5, y: 4, w: 12.3, h: 0, line: { color: SOFT_GREEN, width: 2 } });
        roadmapPoints.forEach((p, i) => {
          const xPos = 0.5 + (i * 2.1);
          slide.addShape(pptx.ShapeType.ellipse, { x: xPos + 0.8, y: 3.8, w: 0.4, h: 0.4, fill: { color: ACCENT_GOLD } });
          slide.addText(p.m, { x: xPos, y: 3.2, w: 2, align: "center", fontSize: 10, bold: true, color: "AAAAAA", fontFace: "Lato" });
          slide.addText(p.t, { x: xPos, y: 4.4, w: 2, align: "center", fontSize: 14, bold: true, color: PRIMARY_GREEN, fontFace: "Lato" });
        });
        break;

      case 13: // Partnerships
        const partners = ["Banks", "NGOs", "Govt", "Suppliers", "Buyers", "Insurers"];
        partners.forEach((p, i) => {
          const x = 1 + (i % 3) * 4;
          const y = 2 + Math.floor(i / 3) * 1.5;
          slide.addShape(pptx.ShapeType.roundRect, { x, y, w: 3.5, h: 1, fill: { color: WHITE }, line: { color: ACCENT_GOLD } });
          slide.addText(p, { x, y, w: 3.5, h: 1, align: "center", valign: "middle", fontSize: 18, bold: true, color: PRIMARY_GREEN });
        });
        break;

      case 14: // Investment Opportunity
        slide.addText("Investor Value", { x: 0.5, y: 1.8, fontSize: 24, bold: true, color: PRIMARY_GREEN, fontFace: "Lato" });
        const valPoints = [
          "Structured agricultural projects",
          "Verified farmer cluster data",
          "Transparent performance updates",
          "Measurable social impact",
          "National food security contribution"
        ];
        valPoints.forEach((p, i) => {
          // Circular checkmark representation
          slide.addShape(pptx.ShapeType.ellipse, { x: 0.5, y: 2.5 + (i * 0.75), w: 0.35, h: 0.35, fill: { color: SOFT_GREEN }, line: { color: PRIMARY_GREEN, width: 1 } });
          slide.addText("✓", { x: 0.5, y: 2.5 + (i * 0.75), w: 0.35, h: 0.35, align: "center", valign: "middle", fontSize: 12, color: PRIMARY_GREEN, bold: true });
          slide.addText(p, { x: 1.0, y: 2.5 + (i * 0.75), w: 5, fontSize: 16, color: DARK_TEXT, fontFace: "Lato" });
        });
        
        // Use of Funds Card
        slide.addShape(pptx.ShapeType.rect, { 
          x: 6.5, y: 1.6, w: 6.3, h: 5.2, 
          fill: { color: WHITE }, 
          line: { color: "EFEFEF", width: 4 } 
        });
        slide.addShape(pptx.ShapeType.rect, { x: 6.5, y: 1.6, w: 0.1, h: 5.2, fill: { color: ACCENT_GOLD } });
        
        slide.addText("Use of Funds", { x: 6.8, y: 1.9, fontSize: 22, bold: true, color: ACCENT_GOLD, fontFace: "Lato" });
        
        const funds = [
          { t: "Farmer Training", d: "Direct technical capacity building & agronomic training at hubs." },
          { t: "Input Financing", d: "Credit facilities for seeds, fertilizers, and modern hand-tools." },
          { t: "Irrigation Support", d: "Solar-powered irrigation kits for year-round agricultural production." },
          { t: "Storage & Aggregation", d: "Rural collection centers to minimize post-harvest waste and loss." },
          { t: "Market Linkage", d: "Logistics and contracting with industrial food processors & off-takers." },
          { t: "Digital Platform", d: "Transparent monitoring system for investor reporting & farmer growth." }
        ];
        funds.forEach((f, i) => {
          const row = Math.floor(i / 2);
          const col = i % 2;
          const xOffset = col * 3.0;
          const yOffset = row * 1.3;
          
          slide.addShape(pptx.ShapeType.roundRect, { x: 6.8 + xOffset, y: 2.5 + yOffset, w: 0.6, h: 0.6, fill: { color: SOFT_GREEN }, rectRadius: 0.2 });
          slide.addText(f.t, { x: 6.8 + xOffset, y: 3.2 + yOffset, w: 2.6, fontSize: 13, bold: true, color: PRIMARY_GREEN, fontFace: "Lato" });
          slide.addText(f.d, { x: 6.8 + xOffset, y: 3.5 + yOffset, w: 2.6, fontSize: 9, color: DARK_TEXT, fontFace: "Lato", italic: true });
        });
        break;

      case 15: // Call to Action
        slide.addText("Let's Grow Nigeria Together", {
          x: 0, y: 2.3, w: "100%", align: "center", fontSize: 44, bold: true, color: WHITE
        });
        slide.addText("hello@gaceenterprise.com.ng", {
          x: 0, y: 3.8, w: "100%", align: "center", fontSize: 20, color: ACCENT_GOLD, bold: true
        });
        slide.addText("www.gaceenterprise.com.ng | +234 800 GACE 001", {
           x: 0, y: 4.5, w: "100%", align: "center", fontSize: 18, color: WHITE, bold: true
        });
        slide.addText("Abuja, Nigeria", {
          x: 0, y: 6.5, w: "100%", align: "center", fontSize: 12, color: WHITE
        });
        break;

      default:
        // Generic Slide fallback
        slide.addText("Content detailed in digital deck.", { 
          x: 0.5, y: 2.5, w: "90%", fontSize: 18, color: bodyColor, fontFace: "Lato" 
        });
        break;
    }

    // Common Footer
    if (index !== 0 && index !== slidesContent.length - 1) {
      slide.addText("GACE ENTERPRISES LIMITED", {
        x: 0.5,
        y: "92%",
        fontSize: 10,
        bold: true,
        color: textColor === WHITE ? WHITE : SECONDARY_GREEN,
      });
      slide.addText(`Slide ${index + 1} / ${slidesContent.length}`, {
        x: "85%",
        y: "92%",
        fontSize: 10,
        color: textColor === WHITE ? WHITE : "AAAAAA",
        align: "right"
      });
    }
  });

  await pptx.writeFile({ fileName: "Gace_Enterprises_Presentation.pptx" });
};
