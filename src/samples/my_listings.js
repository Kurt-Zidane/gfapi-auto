'use strict';
const path = require('path');
const fs = require('fs');
require('dotenv').config({ path: path.resolve(__dirname, '..', '..', '.env') });

const GFAPI_KEY = process.env.GFAPI_KEY;
const GFAPI_SECRET = process.env.GFAPI_SECRET;

if (!GFAPI_KEY || !GFAPI_SECRET) {
    console.error("ERROR: GFAPI_KEY or GFAPI_SECRET is missing in your .env file.");
    process.exit(1);
}

const GfApi = require('../../index'); // gfapi import

async function main() {
    const gfapi = new GfApi(GFAPI_KEY, {
        secret: GFAPI_SECRET,
        algorithm: "SHA1",
        digits: 6,
        period: 30
    }, { logLevel: 'debug' });

    try {
        // Fetch your own profile
        const profile = await gfapi.profile_get();
        console.log('==== My Profile ====');
        console.log(profile);

        const owner = profile.owner;
        if (!owner) {
            console.error("❌ Could not determine owner ID from profile.");
            return;
        }

        // Fetch listings for your account
        const data = await gfapi.listing_of(owner, { limit: 117, status: 'onsale' });
        const listings = data.listings || [];
        console.log(`==== My Listings (${listings.length}) ====`);
        listings.forEach((listing, i) => {
            console.log(`${i + 1}. ${listing.name} | ID: ${listing.id} | Price: ${listing.price} | Status: ${listing.status}`);
        });

        // Save to JSON for reference or bulk relisting
        const filePath = path.join(__dirname, '..', '..', 'my_listings.json');
        fs.writeFileSync(filePath, JSON.stringify(listings, null, 2));
        console.log(`✅ Saved listings to ${filePath}`);

    } catch (err) {
        console.error('==== ERROR fetching profile or listings ====', err.message || err);
    }
}

// Run main
main().catch(err => {
    console.error('==== UNHANDLED ERROR ====', err);
});