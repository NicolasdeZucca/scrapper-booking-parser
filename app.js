import { chromium } from 'playwright';
import { getData } from './src/utils/userTravelData.js';



(async () => {
    try {

        //Obtaining user journey data
        const [destination, checkin, checkout, numberPeople, numberRooms, numberChildren] = await getData();

        // const UrlToParse = 'https://www.booking.com/searchresults.es-ar.html?ss=Barcelona+espa%C3%B1a&lang=es-ar&checkin=2025-08-30&checkout=2025-09-15&group_adults=2&no_rooms=1&group_children=0'
        //TODO: Reemplazar URL para que funcione ok
        const UrlToParse = `https://www.booking.com/searchresults.es-ar.html?ss=${ destination }&lang=es-ar&checkin=${ checkin }&checkout=${ checkout }&group_adults=${ numberPeople }&no_rooms=${ numberRooms }&group_children=${ numberChildren }`;

        //TODO: La paginacion es por cursor hasta cierto punto.


        const browser = await chromium.launch({ headless: false });
        const page = await browser.newPage();
        await page.goto(UrlToParse);


        // await page.waitForEvent('domcontentloaded');


        //Get elements with native functions from playwright
        const titulos = await page.locator('[data-testid="title"]').allTextContents();
        console.log(titulos);


        //Insert JS scripts
        // const result = await page.evaluate(() => {
        //     listTitles = []
        //     let titles = document.querySelectorAll('[data-testid="title"]')

        //     for (let index = 0; index < titles.length; index++) {
        //         console.log(titles[index])
        //         listTitles.push(titles[index].textContent)
        //     }
        //     return listTitles
        // });
        // console.log(result)




    } catch (e) {
        console.error(e)
    }


    // await page.waitForTimeout(5000); // Espera 5 segundos para ver la página
    // await browser.close();
})();

