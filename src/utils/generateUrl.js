import { getData } from './userTravelData.js';


export async function generateBookingUrl() {
    const { destination, checkin, checkout, numberPeople, numberRooms, numberChildren } = await getData()

    return `https://www.booking.com/searchresults.es-ar.html?ss=${ destination }&lang=es-ar&checkin=${ checkin }&checkout=${ checkout }&group_adults=${ numberPeople }&no_rooms=${ numberRooms }&group_children=${ numberChildren }`;
}
