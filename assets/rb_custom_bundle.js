jQuery(document).ready(function($) {

jQuery(".product-bundal-grid-product-button").click(function(){
    const $this=jQuery(this);

    $this.addClass("is_active");
    $this.find("span").text("Added to Bundle");
	let variant_id=$this.find(".product-variant-id").val();
    let product_image=$this.closest(".product-bundal-grid-product-card").find(".product-bundal-grid-product-image img").attr("src");
    let product_title=$this.closest(".product-bundal-grid-product-card").find(".product-bundal-grid-product-info .product-bundal-grid-product-title").text();
    let product_price=$this.closest(".product-bundal-grid-product-card").find(".product-bundal-grid-product-info .product-bundal-grid-product-price").text();
    let product_without_symbol_price=$this.closest(".product-bundal-grid-product-card").find(".product-bundal-grid-product-info .product-bundal-grid-product-price").data("price");
    
    var htmlData=`<div class="create-bundal-box">
                        <div class="create-bundal-image"> 
                            <img class="create-bundal-img" src="${product_image}" alt="${product_title}">
                        </div>
                        <div class="create-bundal-pro-info"> 
                            <div class="create-bundal-pro-title">${product_title}</div>
                            <div class="create-bundal-pro-price" data-variant-id="${variant_id}" data-price="${product_without_symbol_price}"> ${product_price}</div>
                            <div class="create-bundal-pro-qua-rem">
                                <div class="create-bundal-pro-quantity">
                                    <quantity-input class="quantity create-bundal-quantity">
                                        <button class="quantity__button disabled" name="minus" type="button">
                                            <span class="svg-wrapper"><svg xmlns="http://www.w3.org/2000/svg" fill="none" class="icon icon-minus" viewBox="0 0 10 2"><path fill="currentColor" fill-rule="evenodd" d="M.5 1C.5.7.7.5 1 .5h8a.5.5 0 1 1 0 1H1A.5.5 0 0 1 .5 1" clip-rule="evenodd"></path></svg></span>
                                        </button>
                                        <input class="quantity__input" type="number" name="quantity" data-cart-quantity="0" data-min="1" min="1" step="1" value="1">
                                        <button class="quantity__button" name="plus" type="button">
                                            <span class="svg-wrapper"><svg xmlns="http://www.w3.org/2000/svg" fill="none" class="icon icon-plus" viewBox="0 0 10 10"><path fill="currentColor" fill-rule="evenodd" d="M1 4.51a.5.5 0 0 0 0 1h3.5l.01 3.5a.5.5 0 0 0 1-.01V5.5l3.5-.01a.5.5 0 0 0-.01-1H5.5L5.49.99a.5.5 0 0 0-1 .01v3.5l-3.5.01z" clip-rule="evenodd"></path></svg></span>
                                        </button>
                                    </quantity-input>
                                </div>
                                <button class="remove_bundle_item"><svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg"> <g clip-path="url(#clip0_1_450)"> <path d="M11.0002 5.04999H4.0002V12.638C4.0002 12.711 4.0142 12.784 4.0412 12.857C4.07621 12.9277 4.12248 12.9922 4.1782 13.048C4.22537 13.1038 4.28642 13.1463 4.3552 13.171C4.4282 13.198 4.5052 13.212 4.5882 13.212H10.4122C10.4942 13.212 10.5722 13.198 10.6442 13.172C10.7135 13.1471 10.7749 13.1043 10.8222 13.048C10.8765 12.994 10.9185 12.9288 10.9452 12.857C10.9807 12.789 10.9995 12.7136 11.0002 12.637V5.04999ZM10.4122 3.88799H12.7502C12.9142 3.88799 13.0502 3.94799 13.1602 4.06599C13.2167 4.11527 13.2618 4.17617 13.2925 4.24452C13.3232 4.31287 13.3388 4.38705 13.3382 4.46199C13.3382 4.62599 13.2782 4.76699 13.1602 4.88599C13.1066 4.93983 13.0427 4.98215 12.9721 5.01035C12.9016 5.03856 12.8261 5.05204 12.7502 5.04999H12.1622V12.638C12.1622 12.875 12.1162 13.103 12.0252 13.322C11.9352 13.532 11.8112 13.713 11.6562 13.868C11.4988 14.0339 11.3079 14.1644 11.0962 14.251C10.8862 14.342 10.6582 14.388 10.4122 14.388H4.5882C4.3422 14.388 4.1142 14.338 3.9042 14.238C3.69737 14.1483 3.50784 14.0231 3.3442 13.868C3.18747 13.711 3.06192 13.5257 2.9742 13.322C2.8837 13.1053 2.83746 12.8728 2.8382 12.638V5.04999H2.2502C2.09288 5.05273 1.94073 4.99388 1.8262 4.88599C1.71831 4.77146 1.65946 4.6193 1.6622 4.46199C1.66106 4.38828 1.67502 4.31512 1.70323 4.24702C1.73143 4.17891 1.77328 4.11731 1.8262 4.06599C1.88097 4.00893 1.94685 3.9637 2.01977 3.93309C2.0927 3.90248 2.17112 3.88713 2.2502 3.88799H4.5882V3.29999C4.5882 3.06299 4.6332 2.83999 4.7252 2.62999C4.8152 2.41099 4.9392 2.22399 5.0942 2.06999C5.2492 1.90499 5.4312 1.77799 5.6412 1.68699C5.8592 1.59599 6.0912 1.54999 6.3382 1.54999H8.6622C8.9082 1.54999 9.1362 1.59599 9.3462 1.68699C9.5562 1.77699 9.7422 1.90499 9.9062 2.06999C10.0612 2.22399 10.1842 2.41099 10.2762 2.62999C10.3662 2.83999 10.4122 3.06299 10.4122 3.29999V3.88799ZM5.7502 3.88799H9.2502V3.29999C9.25156 3.22341 9.23258 3.14784 9.1952 3.08099C9.16846 3.00919 9.1265 2.94404 9.0722 2.88999C9.02503 2.83415 8.96398 2.79173 8.8952 2.76699C8.82296 2.73053 8.74312 2.71169 8.6622 2.71199H6.3382C6.25728 2.71169 6.17744 2.73053 6.1052 2.76699C6.03642 2.79173 5.97537 2.83415 5.9282 2.88999C5.87252 2.94584 5.82625 3.01034 5.7912 3.08099C5.76274 3.15043 5.74878 3.22496 5.7502 3.29999V3.88799ZM5.7502 7.38799C5.7502 7.22399 5.8052 7.08799 5.9142 6.97799C5.96897 6.92093 6.03485 6.8757 6.10777 6.84509C6.1807 6.81448 6.25912 6.79913 6.3382 6.79999C6.41314 6.79937 6.48732 6.81496 6.55567 6.84568C6.62402 6.8764 6.68492 6.92154 6.7342 6.97799C6.8532 7.08799 6.9122 7.22399 6.9122 7.38799V10.888C6.9122 11.043 6.8522 11.18 6.7342 11.298C6.68288 11.3509 6.62127 11.3928 6.55317 11.421C6.48506 11.4492 6.41191 11.4631 6.3382 11.462C6.18088 11.4647 6.02873 11.4059 5.9142 11.298C5.80825 11.1879 5.74942 11.0408 5.7502 10.888V7.38799ZM8.0882 7.38799C8.0882 7.22399 8.1432 7.08799 8.2522 6.97799C8.30484 6.92205 8.36837 6.87748 8.43888 6.84701C8.50939 6.81654 8.58539 6.80082 8.6622 6.80082C8.73901 6.80082 8.81501 6.81654 8.88552 6.84701C8.95603 6.87748 9.01956 6.92205 9.0722 6.97799C9.1912 7.08799 9.2502 7.22399 9.2502 7.38799V10.888C9.2502 11.043 9.1902 11.18 9.0722 11.298C9.01868 11.3519 8.9547 11.3942 8.88418 11.4224C8.81367 11.4506 8.73812 11.4641 8.6622 11.462C8.5094 11.4628 8.36231 11.4039 8.2522 11.298C8.14625 11.1879 8.08742 11.0408 8.0882 10.888V7.38799Z" fill="#666666"/> </g> <defs> <clipPath id="clip0_1_450"> <rect width="14" height="14" fill="white" transform="translate(0.5 0.799988)"/> </clipPath> </defs> </svg></button>                                
                            </div>
                        </div>
                    </div>
                     `
        
    let check_div=jQuery(".wrap_box .create-bundal-box").length;
    let countData=check_div == 0? 2 : (check_div == 1 ? 1: 0 );
    var blankDivfinal=``;
    for(var i=0; i<countData; i++)
    {
       let blankDiv=` <div class="create-bundal-empty">
                            <div class="create-bundal-image"></div>
                            <div class="create-bundal-pro-info"></div>
                        </div>`;
        blankDivfinal+=blankDiv
    } 
    jQuery(".create-bundal-empty").remove();  
    if(countData == 2)
    {
        jQuery(".wrap_box").html(htmlData + blankDivfinal);
       
    }
    else if(countData == 1)
    {
        jQuery(".create-bundal-box:last").after(htmlData + blankDivfinal )
    }
    else
    {
        jQuery(".create-bundal-box:last").after(htmlData)
    }
    updateTotals();
    checkMaxLimit();
    updateProgressBar();
    

})

function updateTotals() {
    let subtotal = 0;

    jQuery(".create-bundal-box").each(function () {
        let priceText = parseFloat(jQuery(this).find(".create-bundal-pro-price").data("price"));
        let quantity = parseInt(jQuery(this).find(".quantity__input").val()) || 1;
        let price = priceText * quantity;
        console.log("price",price);
        console.log("quantity",quantity);

        console.log("priceText", priceText)
        subtotal += price;
    });

    let discount = subtotal * 0.3;
    let finalTotal = subtotal - discount;

    jQuery(".create-bundal-total-price").text("₹" + finalTotal.toFixed(2));
    jQuery(".create-bundal-discount-price").text("-₹" + discount.toFixed(2) + "(30%)");
}
function checkMaxLimit() {
    let totalItems = jQuery(".create-bundal-box").length;

    if (totalItems >= 3) {
        jQuery(".product-bundal-grid-product-button").addClass("disabled-bundal-btn");
    } else {
        jQuery(".product-bundal-grid-product-button").removeClass("disabled-bundal-btn");
    }
}
if (jQuery(this).hasClass("disabled-bundal-btn")) {
    return; // do nothing if disabled
}


jQuery(document).on("click", ".remove_bundle_item", function () {
    // Get variant ID from removed box
    let removedVariantId = jQuery(this).closest(".create-bundal-box").find(".create-bundal-pro-price").data("variant-id");

    // Remove the item box
    jQuery(this).closest(".create-bundal-box").remove();

    jQuery(".product-bundal-grid-product-button").each(function () {
        let variantId = jQuery(this).find(".product-variant-id").val();
        console.log("variantId", variantId)
        console.log("removedVariantId", removedVariantId)
        if (variantId == removedVariantId) {
            jQuery(this).removeClass("is_active");
            jQuery(this).find("span").text("Add to Bundle");
        }
    });

    jQuery(".create-bundal-empty").remove();

    let count = jQuery(".create-bundal-box").length;
    let blankCount = count === 0 ? 2 : (count === 1 ? 1 : 0);
    let blanks = '';

    for (let i = 0; i <= blankCount; i++) {
        blanks += `<div class="create-bundal-empty"><div class="create-bundal-image"></div><div class="create-bundal-pro-info"></div></div>`;
    }

    jQuery(".wrap_box").append(blanks);

    updateTotals();
    checkMaxLimit();
    updateProgressBar();
});

function updateProgressBar() {
    let count = jQuery(".create-bundal-box").length;
    let percent = Math.min((count / 3) * 100, 100);
    jQuery(".create-bundal-prog-bar").css("width", percent + "%");
}

jQuery(".atc_btn").click(function () {
    let bundleItems = [];
    jQuery(".create-bundal-box").each(function () {
        let variantId = jQuery(this).find(".create-bundal-pro-price").data("variant-id");
        if (variantId) {
            bundleItems.push({
                id: variantId,
                quantity: 1
            });
        }
    });

    if (bundleItems.length < 3) {
        alert("Please add 3 items to the bundle before proceeding.");
        return;
    }
    jQuery.post('/cart/clear.js', function () {
        // Add all bundle items
        jQuery.post('/cart/add.js', { items: bundleItems }, function (response) {
            // Redirect or open cart
            window.location.href = '/cart?discount=BUNDLE30';
        });
    });
});



   
});