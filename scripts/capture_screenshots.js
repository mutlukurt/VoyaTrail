const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');

const sharp = require('sharp');

// Target directories
const OUTPUT_DIR = '/Users/mutlu/Desktop/VoyaTrailScreenshots';
const REPO_DIR = '/Users/mutlu/Desktop/VoyaTrail/screenshots';
const BASE_URL = 'http://localhost:8081';

// Helper to sleep/wait
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

async function run() {
  console.log('Starting automated screenshot collection for VoyaTrail...');
  
  // Ensure target folder exists on Desktop
  if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
    console.log(`Created output directory: ${OUTPUT_DIR}`);
  }

  // Launch Puppeteer
  const browser = await browserLaunchWithRetry();
  const page = await browser.newPage();
  
  // Set larger viewport to beautifully capture the centered mobile virtual chassis
  await page.setViewport({ width: 1200, height: 950, deviceScaleFactor: 2 });

  // Custom click helpers
  async function clickByText(text) {
    console.log(`Clicking element with text: "${text}"`);
    const clicked = await page.evaluate((txt) => {
      const query = txt.toLowerCase().trim();
      const elements = Array.from(document.querySelectorAll('div, span, button, p, a, [role="button"]'));
      
      // Filter elements by text inclusion
      const matching = elements.filter(el => {
        const textContent = (el.textContent || '').trim().toLowerCase();
        return textContent === query || textContent.includes(query);
      });
      
      if (matching.length === 0) return false;
      
      // Sort matching elements by depth/child count to click the deepest leaf matching element
      matching.sort((a, b) => {
        return a.querySelectorAll('*').length - b.querySelectorAll('*').length;
      });
      
      // Find the closest clickable parent to trigger React Native Web event responders correctly
      let target = matching[0];
      const clickableParent = target.closest('[role="button"], [cursor="pointer"], button, a');
      if (clickableParent) {
        target = clickableParent;
      }
      
      target.click();
      
      // Dispatch synthetic bubbles-enabled click event
      const clickEvent = new MouseEvent('click', {
        bubbles: true,
        cancelable: true,
        view: window
      });
      target.dispatchEvent(clickEvent);
      return true;
    }, text);
    if (!clicked) {
      console.warn(`⚠️ Warning: Could not find or click text "${text}"`);
    }
    await delay(1500); // Wait for transitions/animations to finish
  }

  async function clickBottomTab(tabIndex) {
    console.log(`Clicking bottom tab at index: ${tabIndex}`);
    const clicked = await page.evaluate((index) => {
      const divs = Array.from(document.querySelectorAll('div'));
      // Find the navPill structurally: contains exactly 4 child items, each holding an SVG, with a height between 60px and 90px
      const pill = divs.find(el => {
        if (el.children.length !== 4) return false;
        const hasSVGs = Array.from(el.children).every(child => child.querySelector('svg'));
        if (!hasSVGs) return false;
        const rect = el.getBoundingClientRect();
        return rect.height > 60 && rect.height < 90;
      });
      
      if (pill) {
        // Nav pill contains 4 columns (tab items)
        const tabItems = Array.from(pill.children);
        if (tabItems[index]) {
          // Click the tab item's clickable container
          const clickable = tabItems[index].querySelector('div[role="button"]') || tabItems[index].firstElementChild || tabItems[index];
          clickable.click();
          
          const clickEvent = new MouseEvent('click', {
            bubbles: true,
            cancelable: true,
            view: window
          });
          clickable.dispatchEvent(clickEvent);
          return true;
        }
      }
      return false;
    }, tabIndex);
    if (!clicked) {
      console.warn(`⚠️ Warning: Could not click bottom tab index ${tabIndex}`);
    }
    await delay(1500);
  }

  async function takeScreenshot(filename) {
    const tempPath = path.join(OUTPUT_DIR, `temp_full_${filename}`);
    const desktopPath = path.join(OUTPUT_DIR, filename);
    const repoPath = path.join(REPO_DIR, filename);

    // Ensure repo directory exists
    if (!fs.existsSync(REPO_DIR)) {
      fs.mkdirSync(REPO_DIR, { recursive: true });
    }

    // 1. Capture the raw full-page screenshot
    await page.screenshot({ path: tempPath });

    // 2. Crop to phone chassis (width: 780, height: 1688, left: 810, top: 106) using sharp
    try {
      // Crop and save to repository
      await sharp(tempPath)
        .extract({ left: 810, top: 106, width: 780, height: 1688 })
        .toFile(repoPath);

      // Crop and save to Desktop folder
      await sharp(tempPath)
        .extract({ left: 810, top: 106, width: 780, height: 1688 })
        .toFile(desktopPath);

      console.log(`📸 Captured & Cropped: ${filename}`);
    } catch (err) {
      console.error(`❌ Error cropping ${filename}:`, err);
    } finally {
      // 3. Clean up temporary full-page file
      if (fs.existsSync(tempPath)) {
        fs.unlinkSync(tempPath);
      }
    }
    await delay(500);
  }

  try {
    // 1. Navigate to App Home (Which redirects to Onboarding due to Auth Guards)
    console.log(`Navigating to ${BASE_URL}...`);
    await page.goto(BASE_URL, { waitUntil: 'networkidle2' });
    await delay(3000); // Wait for Metro bundle compiles

    // --- ONBOARDING SEQUENCE ---
    // Onboarding Step 1
    await takeScreenshot('01_Onboarding_Step1.png');

    // Click Next -> Onboarding Step 2
    await clickByText('Next');
    await takeScreenshot('02_Onboarding_Step2.png');

    // Click Next -> Onboarding Step 3
    await clickByText('Next');
    await takeScreenshot('03_Onboarding_Step3.png');

    // Click Get Started -> Login Screen
    await clickByText('Get Started');
    await takeScreenshot('04_Login_Screen.png');

    // --- AUTH FLOW ---
    // Click Sign Up Link -> SignUp Screen
    await clickByText('Sign Up');
    await takeScreenshot('05_SignUp_Screen.png');

    // Click Sign In (to navigate back to login)
    await clickByText('Sign In');
    
    // Fill credentials (prefilled by default, but let's click Sign In button)
    await clickByText('Sign In');
    await delay(4000); // Wait for sign-in simulation loader & redirects
    
    // Debug info and force session injection
    console.log(`URL after Sign In: ${page.url()}`);
    await page.evaluate(() => {
      localStorage.setItem('voyatrail_logged_in', 'true');
    });
    
    // If not redirected to home, navigate directly to Home base URL now that session is injected
    if (!page.url().endsWith('/') && !page.url().includes('index')) {
      console.log('Bypassing any slow router replacement redirect. Navigating to Home...');
      await page.goto(BASE_URL, { waitUntil: 'networkidle2' });
      await delay(2000);
    }
    
    console.log(`Current active URL: ${page.url()}`);

    // --- HOME SCREEN ---
    // We are now on Home (Discover) Screen
    await takeScreenshot('06_Home_Discover.png');

    // --- DISCOVERY & DETAILS ---
    // Let's click "Velora Lake" to open detail screen
    await clickByText('Velora Lake');
    await takeScreenshot('07_Destination_Details.png');

    // Click "Book a tour" -> Booking Page
    await clickByText('Book a tour');
    await takeScreenshot('08_Booking_Screen.png');

    // Click '+' to increase guests, select 'Private Guide' upgrade package
    await clickByText('+');
    await clickByText('Private Guide');
    await takeScreenshot('09_Booking_Calculated.png');

    // Click "Confirm Booking" -> Confirmation ticket page
    await clickByText('Confirm Booking');
    await takeScreenshot('10_Ticket_Confirmation.png');

    // Click "Back Home" to return to the Home page before tab shifts
    await clickByText('Back Home');

    // --- DISCOVER TABS & EXPLORE FILTER SHEET ---
    // Go to Explore Tab (Index 1)
    await clickBottomTab(1);
    await takeScreenshot('11_Explore_Catalog.png');

    // Click filters button (svg-containing button next to search bar)
    console.log('Opening Explore filters modal...');
    await page.evaluate(() => {
      const buttons = Array.from(document.querySelectorAll('div[role="button"]'));
      const filterBtn = buttons.find(btn => !btn.textContent && btn.querySelector('svg'));
      if (filterBtn) filterBtn.click();
    });
    await delay(1200);
    await takeScreenshot('12_Explore_Filters.png');

    // Close filters modal by tapping empty space at the top (x: 600, y: 150)
    console.log('Tapping empty backdrop space to close filters...');
    await page.mouse.click(600, 150);
    await delay(1200);

    // --- SAVED / BOOKMARKS SCREEN ---
    await clickBottomTab(2);
    await takeScreenshot('13_Saved_Favorites.png');

    // --- PROFILE & SHEETS SEQUENCE ---
    await clickBottomTab(3);
    await takeScreenshot('14_Profile_Settings.png');

    // Click "Payment Methods" modal sheet
    await clickByText('Payment Methods');
    await takeScreenshot('15_Profile_Payment_Methods.png');

    // Tap backdrop to close
    console.log('Closing Payment Methods sheet...');
    await page.mouse.click(600, 150);
    await delay(1200);

    // Click "Language & Country" region modal sheet
    await clickByText('Language & Country');
    await takeScreenshot('16_Profile_Languages.png');

    // Tap backdrop to close
    console.log('Closing Language & Country sheet...');
    await page.mouse.click(600, 150);
    await delay(1200);

    console.log(`\n🎉 Success! All 16 premium mockup screenshots collected in: ${OUTPUT_DIR}\n`);

  } catch (error) {
    console.error('❌ Error during screenshot collection:', error);
  } finally {
    await browser.close();
  }
}

// Robust launch with retry mechanism (waits for port 8081 if not fully compiled)
async function browserLaunchWithRetry() {
  let attempt = 0;
  while (attempt < 10) {
    try {
      return await puppeteer.launch({
        headless: 'new',
        args: ['--no-sandbox', '--disable-setuid-sandbox']
      });
    } catch (e) {
      attempt++;
      console.log(`Retrying browser launch... (attempt ${attempt}/10)`);
      await delay(2000);
    }
  }
  throw new Error('Could not launch Puppeteer.');
}

run();
