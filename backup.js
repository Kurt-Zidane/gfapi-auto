'use strict';
const path = require('path');
const fs = require('fs');
require('dotenv').config({ path: path.resolve(__dirname, '..', '..', '.env') });

// Load API keys
const GFAPI_KEY = process.env.GFAPI_KEY;
const GFAPI_SECRET = process.env.GFAPI_SECRET;

// Confirm keys are loaded
console.log('GFAPI_KEY:', GFAPI_KEY);
console.log('GFAPI_SECRET:', GFAPI_SECRET);

if (!GFAPI_KEY || !GFAPI_SECRET) {
    console.error("ERROR: GFAPI_KEY or GFAPI_SECRET is missing in your .env file.");
    process.exit(1);
}

// Require gfapi
const GfApi = require('../../index'); // adjust if needed

// Create a single listing
async function createListing(item, gfapi) {
    try {
        const query = {
            name: item.name,
            description: item.description,
            price: item.price,
            tags: item.tags || [],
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

        const listing = await gfapi.listing_post(query);

        // Image path in img folder at repo root
        if (item.photo_url) {
            const photoPath = path.join(__dirname, '..', '..', 'img', item.photo_url);
            if (!fs.existsSync(photoPath)) {
                console.error(`❌ Image not found: ${photoPath}`);
                return;
            }
            await gfapi.upload_photo(listing.id, photoPath, 0); // cover photo
            await gfapi.upload_photo(listing.id, photoPath);    // listing image
        }

        await gfapi.listing_status(listing.id, GfApi.LISTING_STATUS.ONSALE);
        console.log(`✅ Listing created: ${item.name} (ID: ${listing.id})`);
    } catch (err) {
        console.error(`❌ Error listing ${item.name}:`, err.message || err);
    }
}

// Bulk listing
async function bulkList(items, intervalMs = 60000, gfapi) {
    for (let i = 0; i < items.length; i++) {
        await createListing(items[i], gfapi);
        if (i < items.length - 1) {
            console.log(`⏱ Waiting ${intervalMs / 1000} seconds before next listing...`);
            await new Promise(res => setTimeout(res, intervalMs));
        }
    }
    console.log("🎉 All items have been listed!");
}

// Main function
async function main() {
    const gfapi = new GfApi(GFAPI_KEY, {
        secret: GFAPI_SECRET,
        algorithm: "SHA1",
        digits: 6,
        period: 30
    }, {
        logLevel: 'debug'
    });

    while (true) {
        console.log("🔁 Starting a new listing cycle...");
        await bulkList(items, 60000, gfapi); // 45 seconds interval
        console.log("🎉 Cycle finished, starting again in 60 seconds...");
        await new Promise(res => setTimeout(res, 6000));
    }
}

// Items array (keep your 117 items as-is)
const items = [
    { name: 'Chroma Gun Bundle MM2', description: 'Chroma Gun Bundle MM2', price: 999, tags: [], photo_url: 'chroma_gun_bundle.jpg' },
    { name: 'Classic Bundle MM2', description: 'Classic Bundle MM2', price: 2414, tags: [], photo_url: 'classic_bundle.jpg' },
    { name: 'Christmas Bundle MM2', description: 'Christmas Bundle MM2', price: 1999, tags: [], photo_url: 'christmas_bundle.jpg' },
    { name: 'Halloween Bundle MM2', description: 'Halloween Bundle MM2', price: 1499, tags: [], photo_url: 'halloween_bundle.jpg' },
    { name: 'Season 1 Bundle MM2', description: 'Season 1 Bundle MM2', price: 1274, tags: [], photo_url: 'season_1_bundle.jpg' },
    { name: 'Scythe Set MM2', description: 'Scythe Set MM2', price: 699, tags: [], photo_url: 'scythe_set.jpg' },
    { name: 'Chroma Knife Bundle MM2', description: 'Chroma Knife Bundle MM2', price: 1099, tags: [], photo_url: 'chroma_knife_bundle.jpg' },
    { name: '80 Godlies MM2', description: '80 Godlies MM2', price: 5338, tags: [], photo_url: '80_godlies.jpg' },
    { name: '70 Godlies MM2', description: '70 Godlies MM2', price: 4838, tags: [], photo_url: '70_godlies.jpg' },
    { name: '60 Godlies MM2', description: '60 Godlies MM2', price: 3437, tags: [], photo_url: '60_godlies.jpg' },
    { name: '50 Godlies MM2', description: '50 Godlies MM2', price: 2932, tags: [], photo_url: '50_godlies.jpg' },
    { name: '40 Godlies MM2', description: '40 Godlies MM2', price: 2472, tags: [], photo_url: '40_godlies.jpg' },
    { name: '30 Godlies MM2', description: '30 Godlies MM2', price: 1833, tags: [], photo_url: '30_godlies.jpg' },
    { name: '20 Godlies MM2', description: '20 Godlies MM2', price: 1333, tags: [], photo_url: '20_godlies.jpg' },
    { name: '10 Godlies MM2', description: '10 Godlies MM2', price: 867, tags: [], photo_url: '10_godlies.jpg' },
    { name: 'Chroma Raygun MM2', description: 'Chroma Raygun MM2', price: 33599, tags: [], photo_url: 'chroma_raygun.jpg' },
    { name: 'Chroma Alienbeam MM2', description: 'Chroma Alienbeam MM2', price: 53759, tags: [], photo_url: 'chroma_alienbeam.jpg' },
    { name: 'Chroma Blizzard MM2', description: 'Chroma Blizzard MM2', price: 19999, tags: [], photo_url: 'chroma_blizzard.jpg' },
    { name: 'Chroma Treat Gun MM2', description: 'Chroma Treat Gun MM2', price: 9999, tags: [], photo_url: 'chroma_treat_gun.jpg' },
    { name: 'Chroma Sunrise MM2', description: 'Chroma Sunrise MM2', price: 18399, tags: [], photo_url: 'chroma_sunrise.jpg' },
    { name: 'Chroma Sweet Knife MM2', description: 'Chroma Sweet Knife MM2', price: 9999, tags: [], photo_url: 'chroma_sweet_knife.jpg' },
    { name: 'Chroma Snowcannon MM2', description: 'Chroma Snowcannon MM2', price: 15199, tags: [], photo_url: 'chroma_snowcannon.jpg' },
    { name: 'Chroma Alien Set MM2', description: 'Chroma Alien Set MM2', price: 75999, tags: [], photo_url: 'chroma_alien_set.jpg' },
    { name: 'Chroma Snowstorm MM2', description: 'Chroma Snowstorm MM2', price: 13499, tags: [], photo_url: 'chroma_snowstorm.jpg' },
    { name: 'Chroma Heart Wand MM2', description: 'Chroma Heart Wand MM2', price: 8499, tags: [], photo_url: 'chroma_heart_wand.jpg' },
    { name: 'Chroma Sunset MM2', description: 'Chroma Sunset MM2', price: 12799, tags: [], photo_url: 'chroma_sunset.jpg' },
    { name: 'Chroma Snow Dagger MM2', description: 'Chroma Snow Dagger MM2', price: 8999, tags: [], photo_url: 'chroma_snow_dagger.jpg' },
    { name: 'Chroma Ornament MM2', description: 'Chroma Ornament MM2', price: 6499, tags: [], photo_url: 'chroma_ornament.jpg' },
    { name: 'Chroma Watergun MM2', description: 'Chroma Watergun MM2', price: 5999, tags: [], photo_url: 'chroma_watergun.jpg' },
    { name: 'Chroma Sun Set MM2', description: 'Chroma Sun Set MM2', price: 32179, tags: [], photo_url: 'chroma_sun_set.jpg' },
    { name: 'Chroma Sweet Treat Set MM2', description: 'Chroma Sweet Treat Set MM2', price: 18244, tags: [], photo_url: 'chroma_sweet_treat_set.jpg' },
    { name: 'Chroma Sweet Treat Bundle MM2', description: 'Chroma Sweet Treat Bundle MM2', price: 18244, tags: [], photo_url: 'chroma_sweet_treat_bundle.jpg' },
    { name: 'Chroma Snow Set MM2', description: 'Chroma Snow Set MM2', price: 20499, tags: [], photo_url: 'chroma_snow_set.jpg' },
    { name: 'Chroma Bringer Set MM2', description: 'Chroma Bringer Set MM2', price: 499, tags: [], photo_url: 'chroma_bringer_set.jpg' },
    { name: 'Traveler Set MM2', description: 'Traveler Set MM2', price: 19999, tags: [], photo_url: 'traveler_set.jpg' },
    { name: 'Ever Set MM2', description: 'Ever Set MM2', price: 11099, tags: [], photo_url: 'ever_set.jpg' },
    { name: 'Celestial Set MM2', description: 'Celestial Set MM2', price: 6932, tags: [], photo_url: 'celestial_set.jpg' },
    { name: 'Vampire\'s Set MM2', description: 'Vampire\'s Set MM2', price: 4499, tags: [], photo_url: 'vampires_set.jpg' },
    { name: 'Dark Set MM2', description: 'Dark Set MM2', price: 3999, tags: [], photo_url: 'dark_set.jpg' },
    { name: 'Sakura Set MM2', description: 'Sakura Set MM2', price: 4499, tags: [], photo_url: 'sakura_set.jpg' },
    { name: 'Alien Set MM2', description: 'Alien Set MM2', price: 4499, tags: [], photo_url: 'alien_set.jpg' },
    { name: 'Ornament Set MM2', description: 'Ornament Set MM2', price: 1999, tags: [], photo_url: 'ornament_set.jpg' },
    { name: 'Corrupt Set MM2', description: 'Corrupt Set MM2', price: 1789, tags: [], photo_url: 'corrupt_set.jpg' },
    { name: 'Sunset MM2', description: 'Sunset MM2', price: 999, tags: [], photo_url: 'sunset.jpg' },
    { name: 'Sun Set MM2', description: 'Sun Set MM2', price: 1999, tags: [], photo_url: 'sun_set.jpg' },
    { name: 'Rainbow Set MM2', description: 'Rainbow Set MM2', price: 1299, tags: [], photo_url: 'rainbow_set.jpg' },
    { name: 'Snow Set MM2', description: 'Snow Set MM2', price: 1363, tags: [], photo_url: 'snow_set.jpg' },
    { name: 'Soul Set MM2', description: 'Soul Set MM2', price: 1274, tags: [], photo_url: 'soul_set.jpg' },
    { name: 'Bloom Set MM2', description: 'Bloom Set MM2', price: 1199, tags: [], photo_url: 'bloom_set.jpg' },
    { name: 'Sweet Treat Bundle MM2', description: 'Sweet Treat Bundle MM2', price: 1198, tags: [], photo_url: 'sweet_treat_bundle.jpg' },
    { name: 'Sweet Set MM2', description: 'Sweet Set MM2', price: 1198, tags: [], photo_url: 'sweet_set.jpg' },
    { name: 'Sweet Treat Set MM2', description: 'Sweet Treat Set MM2', price: 1198, tags: [], photo_url: 'sweet_treat_set.jpg' },
    { name: 'Full Ice Set MM2', description: 'Full Ice Set MM2', price: 1199, tags: [], photo_url: 'full_ice_set.jpg' },
    { name: 'Ice Set MM2', description: 'Ice Set MM2', price: 399, tags: [], photo_url: 'ice_set.jpg' },
    { name: 'Pearl Set MM2', description: 'Pearl Set MM2', price: 399, tags: [], photo_url: 'pearl_set.jpg' },
    { name: 'Spectre Set MM2', description: 'Spectre Set MM2', price: 399, tags: [], photo_url: 'spectre_set.jpg' },
    { name: 'Full Elderwood Set MM2', description: 'Full Elderwood Set MM2', price: 474, tags: [], photo_url: 'full_elderwood_set.jpg' },
    { name: 'Elderwood Set MM2', description: 'Elderwood Set MM2', price: 374, tags: [], photo_url: 'elderwood_set.jpg' },
    { name: 'Bringer Set MM2', description: 'Bringer Set MM2', price: 274, tags: [], photo_url: 'bringer_set.jpg' },
    { name: 'Full Swirly Set MM2', description: 'Full Swirly Set MM2', price: 499, tags: [], photo_url: 'full_swirly_set.jpg' },
    { name: 'Swirly Set MM2', description: 'Swirly Set MM2', price: 364, tags: [], photo_url: 'swirly_set.jpg' },
    { name: 'Plasma Set MM2', description: 'Plasma Set MM2', price: 199, tags: [], photo_url: 'plasma_set.jpg' },
    { name: 'Iceflake Set MM2', description: 'Iceflake Set MM2', price: 199, tags: [], photo_url: 'iceflake_set.jpg' },
    { name: 'Hallow Set MM2', description: 'Hallow Set MM2', price: 257, tags: [], photo_url: 'hallow_set.jpg' },
    { name: 'Full Bringer Set MM2', description: 'Full Bringer Set MM2', price: 748, tags: [], photo_url: 'full_bringer_set.jpg' },
    { name: 'Luger Set MM2', description: 'Luger Set MM2', price: 478, tags: [], photo_url: 'luger_set.jpg' },
    { name: 'Full Luger Set MM2', description: 'Full Luger Set MM2', price: 679, tags: [], photo_url: 'full_luger_set.jpg' },
    { name: 'Full Seer Set MM2', description: 'Full Seer Set MM2', price: 347, tags: [], photo_url: 'full_seer_set.jpg' },
    { name: 'Vintage Set MM2', description: 'Vintage Set MM2', price: 339, tags: [], photo_url: 'vintage_set.jpg' },
    { name: 'Ancient Set MM2', description: 'Ancient Set MM2', price: 999, tags: [], photo_url: 'ancient_set.jpg' },
    { name: 'Chroma Set MM2', description: 'Chroma Set MM2', price: 1989, tags: [], photo_url: 'chroma_set.jpg' },
    { name: 'Mega Godly Bundle MM2', description: 'Mega Godly Bundle MM2', price: 5338, tags: [], photo_url: 'mega_godly_bundle.jpg' },
    { name: 'Small Set MM2', description: 'Small Set MM2', price: 5338, tags: [], photo_url: 'small_set.jpg' },
    { name: 'Gingerscope MM2', description: 'Gingerscope MM2', price: 29999, tags: [], photo_url: 'gingerscope.jpg' },
    { name: 'Traveler Axe MM2', description: 'Traveler Axe MM2', price: 12399, tags: [], photo_url: 'traveler_axe.jpg' },
    { name: 'Vampire\'s Axe MM2', description: 'Vampire\'s Axe MM2', price: 1648, tags: [], photo_url: 'vampires_axe.jpg' },
    { name: 'Celestial MM2', description: 'Celestial MM2', price: 2999, tags: [], photo_url: 'celestial.jpg' },
    { name: 'Icepiercer MM2', description: 'Icepiercer MM2', price: 699, tags: [], photo_url: 'icepiercer.jpg' },
    { name: 'Turkey MM2', description: 'Turkey MM2', price: 3299, tags: [], photo_url: 'turkey.jpg' },
    { name: 'Harvester MM2', description: 'Harvester MM2', price: 799, tags: [], photo_url: 'harvester.jpg' },
    { name: 'Corrupt Knife MM2', description: 'Corrupt Knife MM2', price: 1299, tags: [], photo_url: 'corrupt_knife.jpg' },
    { name: 'Traveler\'s Gun MM2', description: 'Traveler\'s Gun MM2', price: 6299, tags: [], photo_url: 'travelers_gun.jpg' },
    { name: 'Evergun MM2', description: 'Evergun MM2', price: 5499, tags: [], photo_url: 'evergun.jpg' },
    { name: 'Constellation MM2', description: 'Constellation MM2', price: 4428, tags: [], photo_url: 'constellation.jpg' },
    { name: 'Evergreen MM2', description: 'Evergreen MM2', price: 4135, tags: [], photo_url: 'evergreen.jpg' },
    { name: 'Vampire\'s Gun MM2', description: 'Vampire\'s Gun MM2', price: 2999, tags: [], photo_url: 'vampires_gun.jpg' },
    { name: 'Darksword MM2', description: 'Darksword MM2', price: 1999, tags: [], photo_url: 'darksword.jpg' },
    { name: 'Darkshot MM2', description: 'Darkshot MM2', price: 1999, tags: [], photo_url: 'darkshot.jpg' },
    { name: 'Alienbeam MM2', description: 'Alienbeam MM2', price: 2773, tags: [], photo_url: 'alienbeam.jpg' },
    { name: 'Blossom Gun MM2', description: 'Blossom Gun MM2', price: 2499, tags: [], photo_url: 'blossom_gun.jpg' },
    { name: 'Sakura Knife MM2', description: 'Sakura Knife MM2', price: 2499, tags: [], photo_url: 'sakura_knife.jpg' },
    { name: 'Bauble MM2', description: 'Bauble MM2', price: 1623, tags: [], photo_url: 'bauble.jpg' },
    { name: 'Raygun MM2', description: 'Raygun MM2', price: 1774, tags: [], photo_url: 'raygun.jpg' },
    { name: 'Heart Wand MM2', description: 'Heart Wand MM2', price: 699, tags: [], photo_url: 'heart_wand.jpg' },
    { name: 'Sunrise MM2', description: 'Sunrise MM2', price: 1312, tags: [], photo_url: 'sunrise.jpg' },
    { name: 'Snowcannon MM2', description: 'Snowcannon MM2', price: 1033, tags: [], photo_url: 'snowcannon.jpg' },
    { name: 'Rainbow Knife MM2', description: 'Rainbow Knife MM2', price: 699, tags: [], photo_url: 'rainbow_knife.jpg' },
    { name: 'Rainbow gun mm2', description: 'Rainbow gun mm2', price: 699, tags: [], photo_url: 'rainbow_gun.jpg' },
    { name: 'Spirit knife mm2', description: 'Spirit knife mm2', price: 699, tags: [], photo_url: 'spirit_knife.jpg' },
    { name: 'Soul Gun MM2', description: 'Soul Gun MM2', price: 699, tags: [], photo_url: 'soul_gun.jpg' },
    { name: 'Flora Gun MM2', description: 'Flora Gun MM2', price: 699, tags: [], photo_url: 'flora_gun.jpg' },
    { name: 'Treat Gun MM2', description: 'Treat Gun MM2', price: 699, tags: [], photo_url: 'treat_gun.jpg' },
    { name: 'Bloom Knife MM2', description: 'Bloom Knife MM2', price: 699, tags: [], photo_url: 'bloom_knife.jpg' },
    { name: 'Sweet Knife MM2', description: 'Sweet Knife MM2', price: 699, tags: [], photo_url: 'sweet_knife.jpg' },
    { name: 'Snow Dagger MM2', description: 'Snow Dagger MM2', price: 699, tags: [], photo_url: 'snow_dagger.jpg' },
    { name: 'Bat Knife MM2', description: 'Bat Knife MM2', price: 499, tags: [], photo_url: 'bat_knife.jpg' },
    { name: 'Flowerwood Knife MM2', description: 'Flowerwood Knife MM2', price: 599, tags: [], photo_url: 'flowerwood_knife.jpg' },
    { name: 'Flowerwood Gun MM2', description: 'Flowerwood Gun MM2', price: 599, tags: [], photo_url: 'flowerwood_gun.jpg' },
    { name: 'Flowerwood Set MM2', description: 'Flowerwood Set MM2', price: 999, tags: [], photo_url: 'flowerwood_set.jpg' },
    { name: 'Snowstorm MM2', description: 'Snowstorm MM2', price: 599, tags: [], photo_url: 'snowstorm.jpg' },
    { name: 'Blizzard MM2', description: 'Blizzard MM2', price: 599, tags: [], photo_url: 'blizzard.jpg' },
     { name: 'Blizzard Set MM2', description: 'Blizzard Set MM2', price: 999, tags: [], photo_url: 'blizzard_set.jpg' },
    { name: 'Xenoknife MM2', description: 'Xenoknife MM2', price: 699, tags: [], photo_url: 'xenoknife.jpg' },
     { name: 'Xeno Set MM2', description: 'Xeno Set MM2', price: 1199, tags: [], photo_url: 'xeno_set.jpg' },
    { name: 'Xenoshot MM2', description: 'Xenoshot MM2', price: 699, tags: [], photo_url: 'xenoshot.jpg' },
    { name: 'Waves Knife MM2', description: 'Waves Knife MM2', price: 599, tags: [], photo_url: 'waves_knife.jpg' },
    { name: 'Ocean Gun MM2', description: 'Ocean Gun MM2', price: 599, tags: [], photo_url: 'ocean_gun.jpg' },
    { name: 'Ocean Set MM2', description: 'Ocean Set MM2', price: 999, tags: [], photo_url: 'ocean_set.jpg' },
    { name: 'Heartblade MM2', description: 'Heartblade MM2', price: 298, tags: [], photo_url: 'heartblade.jpg' },
    { name: 'Watergun MM2', description: 'Watergun MM2', price: 399, tags: [], photo_url: 'watergun.jpg' },
    { name: 'Borealis Gun MM2', description: 'Borealis Gun MM2', price: 399, tags: [], photo_url: 'borealis_gun.jpg' },
    { name: 'Australis Knife MM2', description: 'Australis Knife MM2', price: 399, tags: [], photo_url: 'australis_knife.jpg' }
];

module.exports = items;

// Run main
main().catch(err => {
    console.error("==== UNHANDLED ERROR ====", err);
}); 