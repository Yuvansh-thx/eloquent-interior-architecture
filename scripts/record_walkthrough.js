const puppeteer = require('/tmp/capture_tool/node_modules/puppeteer-core');
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const sleep = ms => new Promise(r => setTimeout(r, ms));

async function record() {
  const framesDir = '/tmp/walkthrough_frames';
  if (fs.existsSync(framesDir)) {
    fs.rmSync(framesDir, { recursive: true, force: true });
  }
  fs.mkdirSync(framesDir, { recursive: true });

  const browser = await puppeteer.launch({
    executablePath: '/Applications/Brave Browser.app/Contents/MacOS/Brave Browser',
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 720, deviceScaleFactor: 1 });
  await page.goto('http://localhost:8081', { waitUntil: 'networkidle0' });
  await sleep(1000);

  const client = await page.target().createCDPSession();
  let frameIdx = 0;

  client.on('Page.screencastFrame', async ({ data, sessionId }) => {
    try {
      const buffer = Buffer.from(data, 'base64');
      const filename = path.join(framesDir, `frame_${String(frameIdx++).padStart(5, '0')}.jpg`);
      fs.writeFileSync(filename, buffer);
      await client.send('Page.screencastFrameAck', { sessionId });
    } catch (e) {
      // ignore
    }
  });

  console.log('Starting screencast...');
  await client.send('Page.startScreencast', {
    format: 'jpeg',
    quality: 90,
    everyNthFrame: 1
  });

  // Hold on hero entrance
  await sleep(1500);

  // Jump to Living Space
  console.log('Transitioning to Room 01: Living Space...');
  await page.evaluate(() => {
    document.querySelector('.room-pill-btn[data-jump="1"]').click();
  });
  await sleep(1800);

  // Cycle Ambiance: Day -> Dusk
  console.log('Changing Ambiance to Dusk...');
  await page.evaluate(() => {
    document.body.setAttribute('data-ambiance', 'dusk');
  });
  await sleep(1400);

  // Cycle Ambiance: Dusk -> Night
  console.log('Changing Ambiance to Night...');
  await page.evaluate(() => {
    document.body.setAttribute('data-ambiance', 'night');
  });
  await sleep(1400);

  // Back to Day
  await page.evaluate(() => {
    document.body.setAttribute('data-ambiance', 'day');
  });
  await sleep(1000);

  // Transition to Room 02: Dining Room
  console.log('Transitioning to Room 02: Dining Room...');
  await page.evaluate(() => {
    document.querySelector('.room-pill-btn[data-jump="2"]').click();
  });
  await sleep(1600);

  // Transition to Room 04: Primary Suite
  console.log('Transitioning to Room 04: Primary Suite...');
  await page.evaluate(() => {
    document.querySelector('.room-pill-btn[data-jump="4"]').click();
  });
  await sleep(1600);

  // Transition to Room 05: Garden Room
  console.log('Transitioning to Room 05: Garden Room...');
  await page.evaluate(() => {
    document.querySelector('.room-pill-btn[data-jump="5"]').click();
  });
  await sleep(1600);

  // Transition to Room 06: Bath
  console.log('Transitioning to Room 06: Bath...');
  await page.evaluate(() => {
    document.querySelector('.room-pill-btn[data-jump="6"]').click();
  });
  await sleep(1600);

  // Transition to Room 07: Grand View
  console.log('Transitioning to Room 07: Grand View...');
  await page.evaluate(() => {
    document.querySelector('.room-pill-btn[data-jump="7"]').click();
  });
  await sleep(1800);

  // Open Spatial Directory & Blueprint
  console.log('Opening Spatial Directory & Blueprint...');
  await page.evaluate(() => {
    document.getElementById('btnOpenRoomIndex').click();
  });
  await sleep(2000);

  console.log('Stopping screencast...');
  await client.send('Page.stopScreencast');
  await sleep(500);

  console.log(`Captured ${frameIdx} frames in total.`);
  await browser.close();

  // Call python encoder
  console.log('Encoding video and gif...');
  execSync('python3 scripts/encode_media.py', { stdio: 'inherit' });
  console.log('Encoding complete!');
}

record().catch(err => {
  console.error('Recording failed:', err);
  process.exit(1);
});

