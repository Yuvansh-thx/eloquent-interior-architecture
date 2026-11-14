const puppeteer = require('/tmp/capture_tool/node_modules/puppeteer-core');
const path = require('path');

const sleep = ms => new Promise(r => setTimeout(r, ms));

async function capture() {
  const browser = await puppeteer.launch({
    executablePath: '/Applications/Brave Browser.app/Contents/MacOS/Brave Browser',
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--window-size=1920,1080']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1920, height: 1080, deviceScaleFactor: 1 });
  await page.goto('http://localhost:8081', { waitUntil: 'networkidle0' });
  await sleep(1500);

  const outDir = path.resolve(__dirname, '../docs/screenshots');

  console.log('Capturing 01_hero_entrance.png...');
  await page.screenshot({ path: path.join(outDir, '01_hero_entrance.png') });

  console.log('Capturing 02_living_space.png...');
  await page.evaluate(() => {
    document.querySelector('.room-pill-btn[data-jump="1"]').click();
  });
  await sleep(1200);
  await page.screenshot({ path: path.join(outDir, '02_living_space.png') });

  console.log('Capturing 03_dining_room.png...');
  await page.evaluate(() => {
    document.querySelector('.room-pill-btn[data-jump="2"]').click();
  });
  await sleep(1200);
  await page.screenshot({ path: path.join(outDir, '03_dining_room.png') });

  console.log('Capturing 04_primary_suite.png...');
  await page.evaluate(() => {
    document.querySelector('.room-pill-btn[data-jump="4"]').click();
  });
  await sleep(1200);
  await page.screenshot({ path: path.join(outDir, '04_primary_suite.png') });

  console.log('Capturing 05_garden_room.png...');
  await page.evaluate(() => {
    document.querySelector('.room-pill-btn[data-jump="5"]').click();
  });
  await sleep(1200);
  await page.screenshot({ path: path.join(outDir, '05_garden_room.png') });

  console.log('Capturing 06_the_bath.png...');
  await page.evaluate(() => {
    document.querySelector('.room-pill-btn[data-jump="6"]').click();
  });
  await sleep(1200);
  await page.screenshot({ path: path.join(outDir, '06_the_bath.png') });

  console.log('Capturing 07_grand_view.png...');
  await page.evaluate(() => {
    document.querySelector('.room-pill-btn[data-jump="7"]').click();
  });
  await sleep(1200);
  await page.screenshot({ path: path.join(outDir, '07_grand_view.png') });

  console.log('Capturing 08_dusk_ambiance.png...');
  await page.evaluate(() => {
    document.querySelector('.room-pill-btn[data-jump="1"]').click();
    document.body.setAttribute('data-ambiance', 'dusk');
  });
  await sleep(1200);
  await page.screenshot({ path: path.join(outDir, '08_dusk_ambiance.png') });

  console.log('Capturing 09_night_ambiance.png...');
  await page.evaluate(() => {
    document.body.setAttribute('data-ambiance', 'night');
  });
  await sleep(1200);
  await page.screenshot({ path: path.join(outDir, '09_night_ambiance.png') });

  console.log('Capturing 10_spatial_directory_blueprint.png...');
  await page.evaluate(() => {
    document.body.setAttribute('data-ambiance', 'day');
    document.getElementById('btnOpenRoomIndex').click();
  });
  await sleep(1200);
  await page.screenshot({ path: path.join(outDir, '10_spatial_directory_blueprint.png') });

  console.log('Capturing 11_commission_inquiry.png...');
  await page.evaluate(() => {
    const closeBtn = document.querySelector('[data-close="modalRoomIndex"]');
    if (closeBtn) closeBtn.click();
  });
  await sleep(500);
  await page.evaluate(() => {
    document.getElementById('btnHeaderInquire').click();
  });
  await sleep(1200);
  await page.screenshot({ path: path.join(outDir, '11_commission_inquiry.png') });

  console.log('Capturing 12_projects_archive.png...');
  await page.evaluate(() => {
    const dialogs = document.querySelectorAll('dialog');
    dialogs.forEach(d => { if (d.open) d.close(); });
    document.getElementById('btnNavProjects').click();
  });
  await sleep(1200);
  await page.screenshot({ path: path.join(outDir, '12_projects_archive.png') });

  console.log('All screenshots captured successfully!');
  await browser.close();
}

capture().catch(err => {
  console.error('Error during capture:', err);
  process.exit(1);
});
