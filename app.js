import { getData } from './src/utils/userTravelData.js';
import { scraperHandler } from './src/models/scraperHandler.js';
import { generateBookingUrl } from './src/utils/generateUrl.js';



(async () => {
    try {
        //TODO: La paginacion es por cursor hasta cierto punto.

        //Get data from user
        const userData = await getData()

        //Generate URL to parser
        const urlToParse = generateBookingUrl(userData)

        //start scrapper handler
        const scraper = new scraperHandler(urlToParse);
        await scraper.init()

        //Get elements with native functions from playwright
        const titles = await scraper.getTitles()
        console.log(`Titulos: ${ titles }`)


    } catch (e) {
        console.error(e)
    }
})();

