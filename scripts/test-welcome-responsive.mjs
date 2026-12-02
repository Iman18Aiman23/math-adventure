// Usage: node scripts/test-welcome-responsive.mjs <directory containing playwright>
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { mkdirSync } from 'node:fs';
const require = createRequire(import.meta.url);
const { chromium } = require(process.argv[2] + '/playwright');
const browser = await chromium.launch({ executablePath: 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', headless: true });
mkdirSync('tmp/welcome-responsive.local', { recursive: true });
const errors = [];
const sizes = [[320,568],[360,640],[375,667],[390,844],[393,858],[412,915],[430,932],
  [768,1024],[820,1180],[1024,768],[1280,720],[1366,768],[1440,900],[1920,1080],
  [2560,1440],[568,320],[667,375],[844,390],[1024,600]];
try {
  const page = await browser.newPage();
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  await page.goto('http://127.0.0.1:5173/math-adventure/');
  await page.locator('.wl-page').waitFor();
  for (const [width, height] of sizes) {
    await page.setViewportSize({ width, height });
    await page.locator('.wl-page').evaluate(el => { el.scrollTop = 0; });
    await page.evaluate(() => document.fonts.ready);
    await page.locator('.wl-art img').evaluate(img => img.decode());
    const issues = await page.evaluate(() => {
      const issues = [];
      for (const el of [document.documentElement, document.body, ...document.querySelectorAll('.wl-page, .wl-main, .wl-story, .wl-card')]) {
        if (el.scrollWidth > el.clientWidth + 1) issues.push('horizontal overflow: ' + el.className);
      }
      for (const el of document.querySelectorAll('.wl-page *')) {
        if (el instanceof SVGElement || el.matches('br, source, option, .wl-remember input, .wl-guest-dialog, .wl-guest-dialog *')) continue;
        const r = el.getBoundingClientRect(), css = getComputedStyle(el);
        if (css.display === 'none' || css.visibility === 'hidden') continue;
        if (!r.width || !r.height) continue;
        if (r.left < -1 || r.right > innerWidth + 1) issues.push('outside horizontally: ' + el.className);
      }
      const wrap = document.querySelector('.wl-main');
      const walker = document.createTreeWalker(wrap, NodeFilter.SHOW_TEXT);
      while (walker.nextNode()) {
        const node = walker.currentNode;
        if (!node.textContent.trim() || node.parentElement.closest('select, svg')) continue;
        const range = document.createRange(); range.selectNodeContents(node);
        for (const r of range.getClientRects()) {
          if (r.left < -1 || r.right > innerWidth + 1) issues.push('text outside horizontally: ' + node.textContent);
        }
      }
      if (getComputedStyle(document.querySelector('.wl-card-heading')).textAlign !== 'center') issues.push('welcome heading is not centered');
      if (getComputedStyle(document.querySelector('.wl-page')).backgroundImage !== 'none') issues.push('welcome page uses a decorative background');
      if (getComputedStyle(document.querySelector('.wl-page')).backgroundColor !== 'rgb(255, 255, 255)') issues.push('welcome page background is not white');
      const languageSelect = document.querySelector('.wl-language select');
      const languageCountry = document.querySelector('.wl-language .wl-flag').dataset.country;
      if (languageCountry !== (languageSelect.value === 'bm' ? 'my' : 'us')) issues.push('language flag does not match language');
      for (const button of document.querySelectorAll('.wl-social')) {
        if (button.getBoundingClientRect().height < 44) issues.push('social button target is too small');
      }
      const socialWidths = [...document.querySelectorAll('.wl-social')].map(button => button.getBoundingClientRect().width);
      if (Math.max(...socialWidths) - Math.min(...socialWidths) > 1) issues.push('social buttons do not have equal widths');
      if (innerWidth <= 600) {
        if (getComputedStyle(document.querySelector('.wl-story')).display !== 'none') issues.push('hero visible on mobile');
        const page = document.querySelector('.wl-page');
        const main = document.querySelector('.wl-main');
        const card = document.querySelector('.wl-card');
        const heading = document.querySelector('.wl-card-heading').getBoundingClientRect();
        const tabs = document.querySelector('.wl-mode-tabs').getBoundingClientRect();
        const socialBottom = document.querySelector('.wl-socials').getBoundingClientRect().bottom;
        const primaryBottom = document.querySelector('.wl-auth-stack .wl-primary').getBoundingClientRect().bottom;
        const dividerTop = document.querySelector('.wl-divider').getBoundingClientRect().top;
        const guestRect = document.querySelector('.wl-guest').getBoundingClientRect();
        const legalRect = document.querySelector('.wl-legal').getBoundingClientRect();
        const language = document.querySelector('.wl-language');
        const flag = document.querySelector('.wl-language .wl-flag').getBoundingClientRect();
        const langText = document.querySelector('.wl-language select').getBoundingClientRect();
        const mainRect = main.getBoundingClientRect();
        const cardRect = card.getBoundingClientRect();
        const mainStyle = getComputedStyle(main);
        const bottomPadding = parseFloat(mainStyle.paddingBottom);
        if (page.scrollHeight <= innerHeight + 1 && Math.abs(cardRect.bottom - (mainRect.bottom - bottomPadding)) > 2) issues.push('mobile card does not fill remaining main height');
        if (innerWidth - language.getBoundingClientRect().right < 12) issues.push('language control too close to viewport edge');
        if (langText.left - flag.right > 6) issues.push('language label is too far from its flag');
        if (tabs.top - heading.bottom > 16) issues.push('mobile title-to-tabs spacing is too large');
        if (dividerTop - primaryBottom > 28) issues.push('social login divider is too far below the primary action');
        if (guestRect.top - socialBottom > 56) issues.push('guest option is too far below social login');
        if (legalRect.top < guestRect.bottom) issues.push('legal footer overlaps the guest option');
        for (const label of document.querySelectorAll('.wl-social-label')) {
          if (innerWidth <= 380 && getComputedStyle(label).display !== 'none') issues.push('social label should collapse to icon on narrow mobile');
          if (innerWidth > 380 && getComputedStyle(label).display === 'none') issues.push('social label missing on mobile');
        }
      }
      const boxes = [...document.querySelectorAll('.wl-header, .wl-story, .wl-card')].filter(el => getComputedStyle(el).display !== 'none').map(el => el.getBoundingClientRect());
      for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) {
        const a = boxes[i], b = boxes[j];
        if (Math.min(a.right,b.right) - Math.max(a.left,b.left) > 1 && Math.min(a.bottom,b.bottom) - Math.max(a.top,b.top) > 1) issues.push('sections overlap');
      }
      return issues;
    });
    await page.screenshot({ path: `tmp/welcome-responsive.local/${width}x${height}.png` });
    assert.deepEqual(issues, [], `${width}x${height}`);
    const before = await page.locator('.wl-main').boundingBox();
    await page.locator('.wl-guest').click();
    const after = await page.locator('.wl-main').boundingBox();
    assert.equal(after.width, before.width);
    assert.equal(after.height, before.height);
    const popup = await page.locator('.wl-guest-dialog').boundingBox();
    assert.ok(popup.y >= 0 && popup.y + popup.height <= height, 'Guest dialog fits');
    assert.equal(await page.locator('.wl-guest-dialog').evaluate(el => el.scrollHeight > el.clientHeight + 1), false);
    assert.equal(await page.locator('#wl-guest-name').evaluate(el => el === document.activeElement), true);
    await page.locator('#wl-guest-name').fill('Test');
    await page.locator('.wl-guest-form button').focus();
    await page.keyboard.press('Tab');
    assert.equal(await page.locator('.wl-guest-close').evaluate(el => el === document.activeElement), true);
    await page.locator('#wl-guest-name').fill('');
    await page.keyboard.press('Escape');
    assert.equal(await page.locator('.wl-guest').evaluate(el => el === document.activeElement), true);
    console.log(`${width}x${height}: horizontal bounds, mobile hero, scrolling and guest dialog passed`);
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.locator('.wl-page').evaluate(el => { el.scrollTop = 0; });
  assert.equal(await page.locator('.wl-language select').inputValue(), 'eng');
  assert.equal(await page.locator('.wl-language .wl-flag').getAttribute('data-country'), 'us');
  await page.locator('.wl-language select').selectOption('bm');
  assert.equal(await page.locator('.wl-language .wl-flag').getAttribute('data-country'), 'my');
  await page.locator('.wl-language select').selectOption('eng');
  assert.equal(await page.locator('.wl-card-heading p').count(), 0);
  assert.equal(await page.locator('.wl-register-copy').count(), 0);
  assert.equal(await page.locator('.wl-card-heading h1').innerText(), 'Welcome to ImanAI');
  const legalCopy = await page.locator('.wl-legal').innerText();
  assert.match(legalCopy, /By continuing, you agree to ImanAI’s Terms and Privacy Policy/i);
  assert.equal(await page.locator('.wl-legal a').count(), 2);
  assert.doesNotMatch(await page.locator('.wl-legal').innerText(), /reCAPTCHA/i);
  const legalPageUrl = page.url();
  await page.locator('.wl-legal a').first().click();
  assert.equal(page.url(), legalPageUrl);
  assert.match(await page.locator('.wl-notice').innerText(), /not available yet/i);
  const fieldContrast = await page.locator('.wl-field input[name="identity"]').evaluate(input => getComputedStyle(input, '::placeholder').color);
  assert.equal(fieldContrast, 'rgb(89, 104, 121)');
  await page.locator('.wl-remember input').uncheck();
  const checkboxBorder = await page.locator('.wl-remember > span').evaluate(el => getComputedStyle(el).borderTopColor);
  assert.equal(checkboxBorder, 'rgb(113, 129, 139)');
  const eyeTarget = await page.locator('.wl-eye').boundingBox();
  assert.ok(eyeTarget.width >= 44 && eyeTarget.height >= 44);
  const guestStyle = await page.locator('.wl-guest').evaluate(el => ({ background: getComputedStyle(el).backgroundColor, shadow: getComputedStyle(el).boxShadow }));
  assert.equal(guestStyle.background, 'rgb(232, 245, 255)');
  assert.equal(guestStyle.shadow, 'none');
  const guestIconColor = await page.locator('.wl-guest').evaluate(el => ({
    button: getComputedStyle(el).color,
    icon: getComputedStyle(el.querySelector('svg')).color,
  }));
  assert.equal(guestIconColor.icon, guestIconColor.button);
  await page.locator('.wl-remember input').check();
  const checkboxColor = await page.locator('.wl-remember > span').evaluate(el => getComputedStyle(el).backgroundColor);
  const primaryColor = await page.locator('.wl-primary').first().evaluate(el => getComputedStyle(el).backgroundColor);
  assert.equal(checkboxColor, primaryColor);
  await page.locator('.wl-field input[name="identity"]').focus();
  await page.waitForTimeout(200);
  const fieldFocus = await page.locator('.wl-field').first().evaluate(field => ({
    borderColor: getComputedStyle(field).borderColor,
    boxShadow: getComputedStyle(field).boxShadow,
    inputOutline: getComputedStyle(field.querySelector('input')).outlineStyle,
  }));
  assert.equal(fieldFocus.borderColor, 'rgb(71, 117, 104)');
  assert.match(fieldFocus.boxShadow, /rgba\(71, 117, 104, 0\.14\)/);
  assert.equal(fieldFocus.inputOutline, 'none');
  assert.equal(await page.locator('.wl-field input[name="identity"]').count(), 1);
  assert.equal(await page.locator('.wl-field input[name="password"]').count(), 1);
  assert.equal(await page.locator('.wl-field input').count(), 2);
  assert.equal(await page.locator('.wl-story').isVisible(), false);
  assert.deepEqual(await page.locator('.wl-socials button').evaluateAll(buttons => buttons.map(button => button.getAttribute('aria-label'))), ['Google', 'Facebook', 'Apple']);
  assert.deepEqual(await page.locator('.wl-socials button').evaluateAll(buttons => buttons.map(button => Boolean(button.querySelector('svg')))), [true, true, true]);
  await page.getByRole('tab', { name: 'Sign up' }).click();
  assert.equal(await page.locator('.wl-field input').count(), 3);
  assert.equal(await page.locator('.wl-field input[name="username"]').count(), 1);
  assert.equal(await page.locator('.wl-field input[name="email"]').count(), 1);
  assert.equal(await page.locator('.wl-field input[name="password"]').count(), 1);
  const signupLayout = await page.evaluate(() => {
    const main = document.querySelector('.wl-main');
    const card = document.querySelector('.wl-card');
    return {
      bottomGap: main.getBoundingClientRect().bottom - parseFloat(getComputedStyle(main).paddingBottom) - card.getBoundingClientRect().bottom,
      headingAlignment: getComputedStyle(document.querySelector('.wl-card-heading')).textAlign,
    };
  });
  assert.ok(Math.abs(signupLayout.bottomGap) <= 2);
  assert.equal(signupLayout.headingAlignment, 'center');
  await page.locator('.wl-field input[name="username"]').fill('Aina');
  await page.locator('.wl-field input[name="email"]').fill('aina@example.com');
  await page.locator('.wl-field input[name="password"]').fill('password123');
  await page.locator('#wl-auth-panel .wl-primary').click();
  assert.match(await page.locator('.wl-notice').innerText(), /not available yet/i);
  await page.getByRole('tab', { name: 'Log in' }).click();
  assert.equal(await page.locator('.wl-field input').count(), 2);

  assert.equal(await page.locator('.wl-guest:not(:disabled)').count(), 1);
  assert.equal(await page.locator('.wl-primary:not(:disabled)').count() >= 1, true);
  const guestInput = page.locator('#wl-guest-name');
  const guestInputDefault = await guestInput.evaluate(input => ({
    border: getComputedStyle(input).borderColor,
    borderWidth: getComputedStyle(input).borderWidth,
    radius: getComputedStyle(input).borderRadius,
    background: getComputedStyle(input).backgroundColor,
  }));
  assert.deepEqual(guestInputDefault, {
    border: 'rgb(216, 224, 229)',
    borderWidth: '1px',
    radius: '13px',
    background: 'rgb(255, 255, 255)',
  });
  await page.locator('.wl-guest').click();
  await guestInput.focus();
  await page.waitForTimeout(200);
  const guestInputFocus = await guestInput.evaluate(input => ({
    border: getComputedStyle(input).borderColor,
    shadow: getComputedStyle(input).boxShadow,
    outline: getComputedStyle(input).outlineStyle,
  }));
  assert.equal(guestInputFocus.border, 'rgb(71, 117, 104)');
  assert.match(guestInputFocus.shadow, /rgba\(71, 117, 104, 0\.14\)/);
  assert.equal(guestInputFocus.outline, 'none');
  await page.locator('.wl-guest-close').click();
  assert.equal(await page.locator('.wl-guest-dialog').evaluate(el => el.open), false);
  await page.locator('.wl-guest').click();
  await page.mouse.click(2, 2);
  assert.equal(await page.locator('.wl-guest-dialog').evaluate(el => el.open), false);
  await page.locator('.wl-guest').click();
  assert.equal(await page.locator('.wl-guest-form button').isDisabled(), true);
  await page.locator('#wl-guest-name').fill('  Aina  ');
  await page.locator('.wl-guest-form button').click();
  await page.locator('.wl-page').waitFor({ state: 'detached' });
  assert.equal(await page.evaluate(() => localStorage.getItem('mathAdventurePlayer')), 'Aina');
  assert.equal(await page.locator('#root').evaluate(el => el.inert), false);
  await page.reload();
  await page.locator('.ih-root').waitFor();
  assert.equal(await page.locator('.wl-page').count(), 0);
  assert.deepEqual(errors, []);
  console.log(`All ${sizes.length} viewports, guest interactions/persistence and browser console passed.`);
} finally { await browser.close(); }
