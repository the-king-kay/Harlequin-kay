import asyncio
from playwright.async_api import async_playwright, expect
import os

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        page = await browser.new_page()

        # Print console logs
        page.on("console", lambda msg: print(f"PAGE LOG: {msg.text}"))

        # Get the absolute path to the HTML file
        file_path = os.path.abspath('product.html')
        await page.goto(f'file://{file_path}')

        # 1. Verify products are rendered
        await expect(page.locator('.isotope-item')).to_have_count(16)

        # 2. Test "Add to Cart"
        # Click "Quick View" on the first product
        await page.locator('.isotope-item').first.get_by_text("Quick View").click()

        # Verify the modal appears and has the correct product name
        modal = page.locator('.js-modal1')
        await expect(modal).to_be_visible()
        await expect(modal.locator('.js-name-detail')).to_have_text('Esprit Ruffle Shirt')

        # Click "Add to cart" in the modal
        await modal.get_by_text("Add to cart").click()

        # Verify the sweet alert confirmation appears
        await expect(page.locator('.swal-title', has_text='Esprit Ruffle Shirt')).to_be_visible()
        await page.locator('.swal-button--confirm').click() # Close the alert

        # Verify the cart icon updates
        cart_icon = page.locator('.js-show-cart')
        await expect(cart_icon).to_have_attribute('data-notify', '1')

        # Open the cart panel and verify the item is there
        await cart_icon.click()
        await expect(page.locator('.header-cart-item-name')).to_have_text('Esprit Ruffle Shirt')
        await expect(page.locator('.header-cart-total')).to_contain_text('$16.64')

        # Take a screenshot of the open cart
        await page.screenshot(path="jules-scratch/verification/verification.png")

        # Close the cart panel
        await page.locator('.js-hide-cart').click()

        # 3. Test filtering
        # Click the "Men" filter
        await page.get_by_role("button", name="Men").click()
        # Wait for isotope to rearrange
        await page.wait_for_timeout(500)
        # Verify only men's products are visible (3 of them)
        await expect(page.locator('.isotope-item:visible')).to_have_count(3)

        # 4. Test Wishlist
        # Click the wishlist icon on the second product ('Herschel supply')
        await page.locator('.isotope-item[data-product-id="2"]').get_by_role('link').nth(1).click()
        # Verify the sweet alert confirmation
        await expect(page.locator('.swal-title', has_text='Herschel supply')).to_be_visible()
        await page.locator('.swal-button--confirm').click()

        # Verify the main wishlist icon updates
        wishlist_icon = page.locator('.zmdi-favorite-outline').locator('..')
        await expect(wishlist_icon).to_have_attribute('data-notify', '1')

        await browser.close()

asyncio.run(main())
