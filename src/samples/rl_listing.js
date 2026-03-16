// Sample code to create a listing for Fortnite.
// Your Gameflip account needs to be verified and Steam connected.
//
// Generate the API Key and OTP secret in [Settings page](https://gameflip.com/settings)
//
// Type in bash shell:
// ```
//   export GFAPI_KEY=my_api_key
//   export GFAPI_SECRET=my_api_secret
//   node src/samples/bulk_listing.js
// ```
//
// If you are using an IDE, set the `GFAPI_KEY` and `GFAPI_SECRET` in the Run Configuration Environment.
// Be careful not to commit/push anything with the API key/secret to a public repository.

'use strict';
require('dotenv').config();
const GFAPI_KEY = process.env.GFAPI_KEY;
const GFAPI_SECRET = process.env.GFAPI_SECRET;

// For your own code, use the 'gfapi' library (`npm install 'iJJi/gfapi').
const GfApi = require('../../index'); // require('gfapi')

async function createListing(item, gfapi) {
    try {
        let query = {
            name: item.name,
            description: item.description,
            price: item.price,
            tags: item.tags,
            upc: "GF0000ROBLOX",
            platform: GfApi.PLATFORM.UNKNOWN,
            shipping_within_days: GfApi.SHIPPING_WITHIN_DAYS.ONE,
            expire_in_days: GfApi.EXPIRE_IN_DAYS.THIRTY,
            
            category: GfApi.CATEGORY.INGAME,
            kind: GfApi.KIND.ITEM,
            digital: true,
            digital_region: 'none',
            digital_deliverable: 'transfer',
            shipping_predefined_package: 'None',
            shipping_fee: 0,
            shipping_paid_by: 'seller',
        };

        let listing = await gfapi.listing_post(query);
        await gfapi.upload_photo(listing.id, item.photo_url, 0); // cover photo
        await gfapi.upload_photo(listing.id, item.photo_url);    // listing image
        await gfapi.listing_status(listing.id, GfApi.LISTING_STATUS.ONSALE);

        console.log(`Listing created: ${item.name} (ID: ${listing.id})`);
    } catch (err) {
        console.error(`Error listing ${item.name}:`, err);
    }
}

async function bulkList(items, intervalMs = 120000, gfapi) {
    for (let i = 0; i < items.length; i++) {
        await createListing(items[i], gfapi);
        if (i < items.length - 1) {
            console.log(`Waiting ${intervalMs / 1000} seconds before next listing...`);
            await new Promise(res => setTimeout(res, intervalMs));
        }
    }
    console.log("All items have been listed!");
}

// Create a Fortnite listing
async function main() {
    // Create GF API client. Options: logLevel
    // * `trace` (logs HTTP requests/responses)
    // * `debug` (outputs HTTP requests)
    const gfapi = new GfApi(GFAPI_KEY, {
        secret: GFAPI_SECRET,
        algorithm: "SHA1",
        digits: 6,
        period: 30
    }, {
        logLevel: 'debug'
    });
    
    const items = [
      {
        name: 'Snow Dagger MM2',
        description: 'Snow Dagger MM2',
        price: 499, // in cents
        tags: [],
        photo_url: 'img/snow_dagger.jpeg'
      },
      {
        name: 'Sweet Set MM2',
        description: 'Sweet Set MM2',
        price: 1099,
        tags: [],
        photo_url: 'img/sweet_set.jpeg'
      },
      // Add more items here
    ];

    // Start the bulk listing
    bulkList(items, 60000, gfapi);
}

// Run main() and catch any unhandle Promise errors
main().catch(err => {
    console.log('==== ERROR', err);
});
