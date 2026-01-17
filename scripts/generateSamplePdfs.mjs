import PDFDocument from 'pdfkit';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const outputDir = path.join(__dirname, '..', 'public', 'sample-pdfs');

// Ensure output directory exists
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

// Sample claim 1 - Simple auto insurance claim
function generateClaim1() {
  const doc = new PDFDocument();
  const outputPath = path.join(outputDir, 'sample-claim-1.pdf');
  doc.pipe(fs.createWriteStream(outputPath));

  doc.fontSize(20).text('Auto Insurance Claim Report', { align: 'center' });
  doc.moveDown();
  doc.fontSize(12).text('Claim Number: AC-2024-001234');
  doc.text('Policy Number: AUTO-789456123');
  doc.text('Date of Incident: January 15, 2024');
  doc.text('Date Filed: January 16, 2024');
  doc.moveDown();

  doc.fontSize(16).text('Policyholder Information');
  doc.moveDown(0.5);
  doc.fontSize(12).text('Name: John Anderson');
  doc.text('Address: 123 Main Street, Springfield, IL 62701');
  doc.text('Phone: (555) 123-4567');
  doc.text('Email: john.anderson@email.com');
  doc.moveDown();

  doc.fontSize(16).text('Incident Details');
  doc.moveDown(0.5);
  doc.fontSize(12).text('Type of Incident: Vehicle Collision');
  doc.text('Location: Intersection of Oak Ave and Maple Street, Springfield, IL');
  doc.text('Description: Minor rear-end collision at traffic light. The insured vehicle was stopped at a red light when struck from behind by another vehicle. Damage limited to rear bumper and taillight assembly.');
  doc.moveDown();

  doc.fontSize(16).text('Vehicle Information');
  doc.moveDown(0.5);
  doc.fontSize(12).text('Make/Model: 2020 Honda Accord');
  doc.text('VIN: 1HGCV1F3XLA123456');
  doc.text('License Plate: IL ABC1234');
  doc.moveDown();

  doc.fontSize(16).text('Damage Assessment');
  doc.moveDown(0.5);
  doc.fontSize(12).text('Estimated Repair Cost: $2,850');
  doc.text('Deductible: $500');
  doc.text('Claim Amount: $2,350');
  doc.moveDown();

  doc.fontSize(16).text('Claim Status');
  doc.moveDown(0.5);
  doc.fontSize(12).text('Status: Approved');
  doc.text('Adjuster: Sarah Mitchell');
  doc.text('Payment Date: January 25, 2024');

  doc.end();
  console.log('✓ Generated sample-claim-1.pdf');
}

// Sample claim 2 - Detailed property damage claim (multi-page)
function generateClaim2() {
  const doc = new PDFDocument();
  const outputPath = path.join(outputDir, 'sample-claim-2.pdf');
  doc.pipe(fs.createWriteStream(outputPath));

  doc.fontSize(20).text('Property Damage Insurance Claim', { align: 'center' });
  doc.moveDown();
  doc.fontSize(12).text('Claim Number: PD-2024-005678');
  doc.text('Policy Number: HOME-456789012');
  doc.text('Date of Loss: December 28, 2023');
  doc.text('Date Filed: December 29, 2023');
  doc.moveDown();

  doc.fontSize(16).text('Property Owner Information');
  doc.moveDown(0.5);
  doc.fontSize(12).text('Name: Maria Rodriguez');
  doc.text('Property Address: 456 Elm Street, Riverside, CA 92501');
  doc.text('Mailing Address: Same as above');
  doc.text('Phone: (555) 987-6543');
  doc.text('Email: maria.rodriguez@email.com');
  doc.moveDown();

  doc.fontSize(16).text('Incident Description');
  doc.moveDown(0.5);
  doc.fontSize(12).text('Type of Loss: Water Damage');
  doc.text('Cause: Burst pipe in second-floor bathroom during freezing weather conditions. Water leaked through ceiling into first-floor living room and kitchen. Incident discovered upon return from holiday travel.');
  doc.moveDown();
  doc.text('Affected Areas:');
  doc.list([
    'Second-floor bathroom (source of leak)',
    'First-floor living room ceiling and walls',
    'First-floor kitchen ceiling',
    'Hardwood flooring in living room',
    'Electrical fixtures in affected areas'
  ]);
  doc.moveDown();

  // Page 2
  doc.addPage();
  doc.fontSize(16).text('Damage Assessment Details');
  doc.moveDown(0.5);
  doc.fontSize(12).text('Inspection Date: January 2, 2024');
  doc.text('Inspector: Robert Chen, Licensed Adjuster #LA-98765');
  doc.moveDown();

  doc.fontSize(14).text('Itemized Damage Report:');
  doc.moveDown(0.5);
  doc.fontSize(12).text('1. Plumbing Repairs');
  doc.text('   - Replace burst copper pipe: $450');
  doc.text('   - Repair bathroom fixtures: $325');
  doc.text('   Subtotal: $775');
  doc.moveDown(0.5);

  doc.text('2. Ceiling Repairs');
  doc.text('   - Remove damaged drywall: $600');
  doc.text('   - Install new drywall: $1,200');
  doc.text('   - Painting and finishing: $800');
  doc.text('   Subtotal: $2,600');
  doc.moveDown(0.5);

  doc.text('3. Flooring Replacement');
  doc.text('   - Remove damaged hardwood (approx. 300 sq ft): $900');
  doc.text('   - Install new hardwood flooring: $4,500');
  doc.text('   - Finishing and sealing: $600');
  doc.text('   Subtotal: $6,000');
  doc.moveDown(0.5);

  doc.text('4. Electrical Work');
  doc.text('   - Inspect and replace damaged fixtures: $850');
  doc.text('   Subtotal: $850');
  doc.moveDown();

  doc.fontSize(14).text('Financial Summary:');
  doc.moveDown(0.5);
  doc.fontSize(12).text('Total Estimated Repair Cost: $10,225');
  doc.text('Policy Deductible: $1,000');
  doc.text('Coverage Amount: $9,225');
  doc.moveDown();

  doc.fontSize(16).text('Claim Status');
  doc.moveDown(0.5);
  doc.fontSize(12).text('Status: Under Review');
  doc.text('Assigned Adjuster: Robert Chen');
  doc.text('Expected Resolution: February 15, 2024');
  doc.text('Additional Documentation Required: Water damage photos, contractor estimates');

  doc.end();
  console.log('✓ Generated sample-claim-2.pdf');
}

// Sample claim 3 - Health insurance claim
function generateClaim3() {
  const doc = new PDFDocument();
  const outputPath = path.join(outputDir, 'sample-claim-3.pdf');
  doc.pipe(fs.createWriteStream(outputPath));

  doc.fontSize(20).text('Health Insurance Claim Form', { align: 'center' });
  doc.moveDown();
  doc.fontSize(12).text('Claim Number: HI-2024-012345');
  doc.text('Policy Number: HEALTH-234567890');
  doc.text('Date of Service: January 10, 2024');
  doc.text('Date Submitted: January 18, 2024');
  doc.moveDown();

  doc.fontSize(16).text('Patient Information');
  doc.moveDown(0.5);
  doc.fontSize(12).text('Name: David Thompson');
  doc.text('Date of Birth: March 15, 1985');
  doc.text('Member ID: HTH234567890');
  doc.text('Address: 789 Pine Avenue, Portland, OR 97201');
  doc.text('Phone: (555) 246-8135');
  doc.moveDown();

  doc.fontSize(16).text('Provider Information');
  doc.moveDown(0.5);
  doc.fontSize(12).text('Provider Name: Portland Family Medical Center');
  doc.text('Provider ID: PFM-12345');
  doc.text('Address: 1200 Healthcare Drive, Portland, OR 97202');
  doc.text('Tax ID: 12-3456789');
  doc.text('Phone: (555) 789-4561');
  doc.moveDown();

  doc.fontSize(16).text('Service Details');
  doc.moveDown(0.5);
  doc.fontSize(12).text('Type of Service: Outpatient Medical Consultation');
  doc.text('Diagnosis Code: J06.9 - Acute upper respiratory infection');
  doc.text('Procedure Codes:');
  doc.list([
    '99214 - Office visit, established patient, 30-39 minutes',
    '71045 - Chest X-ray, single view',
    '85025 - Complete blood count'
  ]);
  doc.moveDown();

  doc.fontSize(16).text('Billing Information');
  doc.moveDown(0.5);
  doc.fontSize(12);
  doc.text('Provider Charges:');
  doc.text('  Office Visit (99214): $185.00');
  doc.text('  Chest X-ray (71045): $125.00');
  doc.text('  Blood Count (85025): $45.00');
  doc.text('Total Charges: $355.00');
  doc.moveDown();

  doc.text('Insurance Coverage:');
  doc.text('  Plan: PPO Standard');
  doc.text('  Copay: $30.00 (paid at time of service)');
  doc.text('  Coinsurance: 20% after copay');
  doc.text('  Allowed Amount: $325.00');
  doc.text('  Insurance Pays (80%): $236.00');
  doc.text('  Patient Responsibility: $89.00');
  doc.moveDown();

  // Page 2
  doc.addPage();
  doc.fontSize(16).text('Claim Processing Details');
  doc.moveDown(0.5);
  doc.fontSize(12).text('Received Date: January 18, 2024');
  doc.text('Processed Date: January 22, 2024');
  doc.text('Claim Status: Approved and Paid');
  doc.moveDown();

  doc.fontSize(14).text('Explanation of Benefits:');
  doc.moveDown(0.5);
  doc.fontSize(12);
  doc.text('This claim has been processed according to your health insurance policy benefits. The provider has been paid directly for covered services. You are responsible for any copayment, deductible, and coinsurance amounts as indicated above.');
  doc.moveDown();

  doc.text('Your annual deductible status:');
  doc.text('  Annual Deductible: $1,500');
  doc.text('  Amount Met to Date: $750');
  doc.text('  Remaining: $750');
  doc.moveDown();

  doc.text('Out-of-Pocket Maximum:');
  doc.text('  Annual Maximum: $6,000');
  doc.text('  Amount Met to Date: $1,200');
  doc.text('  Remaining: $4,800');
  doc.moveDown();

  doc.fontSize(16).text('Payment Information');
  doc.moveDown(0.5);
  doc.fontSize(12).text('Payment to Provider: $236.00');
  doc.text('Payment Date: January 25, 2024');
  doc.text('Payment Method: Electronic Funds Transfer');
  doc.text('Check/Reference Number: EFT-20240125-012345');
  doc.moveDown();

  doc.fontSize(16).text('Contact Information');
  doc.moveDown(0.5);
  doc.fontSize(12);
  doc.text('If you have questions about this claim, please contact:');
  doc.text('Customer Service: 1-800-555-HEALTH (4325)');
  doc.text('Hours: Monday-Friday, 8:00 AM - 8:00 PM EST');
  doc.text('Website: www.healthinsurance.com');
  doc.text('Member Portal: portal.healthinsurance.com');

  doc.end();
  console.log('✓ Generated sample-claim-3.pdf');
}

// Generate all PDFs
console.log('Generating sample PDFs...\n');
generateClaim1();
generateClaim2();
generateClaim3();
console.log('\nAll sample PDFs generated successfully!');
console.log(`Output directory: ${outputDir}`);
