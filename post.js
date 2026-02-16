
document.addEventListener("DOMContentLoaded", () => {
    const lostRadio = document.getElementById("lost");
    const foundRadio = document.getElementById("found");
    const itemName = document.getElementById("item-name");
    const itemDescription = document.getElementById("item-description");
    const itemCategory = document.getElementById("item-category");
    const itemLocation = document.getElementById("item-location");
    const itemDate = document.getElementById("item-date");
    const itemImage = document.getElementById("photo-upload");

    let base64Image = "";
    const upload = document.getElementById('photo-upload')
    const preview = document.getElementById('image-preview')
    const remove = document.getElementById('remove-image')
    const previewContainer = document.getElementById('image-preview-container')
    const uploadPlaceholder = document.getElementById('upload-placeholder');

    // Contact Information Elements
    const contactName = document.getElementById("contact-name");
    const contactEmail = document.getElementById("contact-email");
    const contactPhone = document.getElementById("contact-phone");

    const itemNameError = document.getElementById("item-name-error");
    const itemDescriptionError = document.getElementById("item-description-error");
    const itemCategoryError = document.getElementById("item-category-error");
    const itemLocationError = document.getElementById("item-location-error");
    const itemDateError = document.getElementById("item-date-error");
    const itemImageError = document.getElementById("item-image-error");

    const contactNameError = document.getElementById("contact-name-error");
    const contactEmailError = document.getElementById("contact-email-error");
    const contactPhoneError = document.getElementById("contact-phone-error");

    const form = document.getElementById("post-form");

    // Helper functions to clear errors
    function clearError(input, errorElement) {
        input.classList.remove("border-red-500", "focus:border-red-500", "focus:ring-red-500");
        input.classList.add("border-gray-300"); // Reset to default
        errorElement.innerText = "";
    }

    function showError(input, errorElement, message) {
        input.classList.add("border-red-500", "focus:border-red-500", "focus:ring-red-500");
        input.classList.remove("border-gray-300");
        errorElement.innerText = message;
    }

    // Add input event listeners to clear errors on typing
    [itemName, itemDescription, itemCategory, itemLocation, itemDate, contactName, contactEmail, contactPhone].forEach(input => {
        input.addEventListener('input', () => {
            const errorId = input.id + "-error";
            const errorEl = document.getElementById(errorId);
            if (errorEl) clearError(input, errorEl);
        });
    });


    upload.addEventListener('change', function () {
        const file = this.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function (e) {
                base64Image = e.target.result;
                preview.src = base64Image;
                previewContainer.classList.remove('hidden');
                uploadPlaceholder.classList.add('hidden');
                itemImageError.innerText = ""; // Clear image error
            }
            reader.readAsDataURL(file);
        }
    })

    remove.addEventListener('click', () => {
        upload.value = '';
        base64Image = '';
        preview.src = '';
        previewContainer.classList.add('hidden');
        uploadPlaceholder.classList.remove('hidden');
    })

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const status = lostRadio.checked ? "lost" : "found";

        const itemNameValue = itemName.value.trim();
        const itemDescriptionValue = itemDescription.value.trim();
        const itemCategoryValue = itemCategory.value;
        const itemLocationValue = itemLocation.value.trim();
        const itemDateValue = itemDate.value;
        // const itemImageValue = itemImage.value; // Not required

        const contactNameValue = contactName.value.trim();
        const contactEmailValue = contactEmail.value.trim();
        const contactPhoneValue = contactPhone.value.trim();

        let isValid = true;

        if (itemNameValue === "") {
            isValid = false;
            showError(itemName, itemNameError, "Item Name is required");
        }

        if (itemDescriptionValue === "") {
            isValid = false;
            showError(itemDescription, itemDescriptionError, "Item Description is required");
        }

        if (itemCategoryValue === "") {
            isValid = false;
            showError(itemCategory, itemCategoryError, "Please select a category");
        }

        if (itemLocationValue === "") {
            isValid = false;
            showError(itemLocation, itemLocationError, "Item Location is required");
        }

        if (itemDateValue === "") {
            isValid = false;
            showError(itemDate, itemDateError, "Date is required");
        }

        // Contact Info Validation
        if (contactNameValue === "") {
            isValid = false;
            showError(contactName, contactNameError, "Full Name is required");
        }

        if (contactEmailValue === "") {
            isValid = false;
            showError(contactEmail, contactEmailError, "Email is required");
        }

        if (contactPhoneValue === "") {
            isValid = false;
            showError(contactPhone, contactPhoneError, "Phone number is required");
        }

        if (!isValid) {
            return;
        }

        const post = {
            id: Date.now(),
            status,
            itemName: itemNameValue,
            itemDescription: itemDescriptionValue,
            itemCategory: itemCategoryValue,
            itemLocation: itemLocationValue,
            itemDate: itemDateValue,
            contactName: contactNameValue,
            contactEmail: contactEmailValue,
            contactPhone: contactPhoneValue,
            itemImage: base64Image,
            createdAt: new Date().toISOString()
        };

        const posts = JSON.parse(localStorage.getItem("posts")) || [];
        posts.push(post);
        localStorage.setItem("posts", JSON.stringify(posts));

        // Optional: Show success feedback? For now redirecting.
        window.location.href = "index.html";
    });
});
