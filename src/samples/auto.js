async function createListing() {

    const listing = await api.listing_post({
        name: "Snow Dagger MM2",
        description: "Snow Dagger MM2",
        price: 499,
        category: GfApi.CATEGORY.INGAME,
        platform: GfApi.PLATFORM.ROBLOX,
        kind: GfApi.KIND.ITEM,
        upc: "GF0000ROBLOX",
        accept_currency: "USD",
        tags: ["id: ", "type: "],
        digital_deliverable: 'transfer',
        shipping_within_days: GfApi.SHIPPING_WITHIN_DAYS.ONE,
        expire_in_days: GfApi.EXPIRE_IN_DAYS.THIRTY
    });

    await api.listing_status(listing.id, GfApi.LISTING_STATUS.ONSALE);

    console.log("Listing created:", listing.id);
}

createListing();
