document.addEventListener("DOMContentLoaded", () => {
    const postId = new URLSearchParams(window.location.search).get("id");
    const posts = JSON.parse(localStorage.getItem('posts')) || [];
    const postDetail = posts.find(p => p.id === Number(postId));

    const editPopupContainer = document.getElementById('editPopupContainer');
    const editFormContainer = document.getElementById('editFormContainer');
    const detailContainer = document.getElementById('detail-container');
    const closePopup = document.getElementById('closePopup')

    if (postDetail) {
        const isLost = postDetail.status === 'lost'
        const statusColor = isLost ? 'bg-red-50 text-red-700 border-red-100' : 'bg-emerald-50 text-emerald-700 border-emerald-100';
        const statusLabel = isLost ? 'Lost' : 'Found';
        const formattedDate = new Date(postDetail.itemDate).toLocaleDateString("en-US", { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
        const postedAgo = new Date(postDetail.createdAt).toLocaleDateString("en-US", { month: 'short', day: 'numeric' });
        detailContainer.innerHTML = `
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            <!-- Left Column: Image -->
            <div>
                <div class="rounded-2xl overflow-hidden bg-gray-100 border border-gray-200 shadow-sm aspect-[4/3] relative group">
                    ${postDetail.itemImage
                ? `<img src="${postDetail.itemImage}" class="w-full h-full object-cover transition-transform duration-700 hover:scale-105 cursor-zoom-in" onclick="window.open(this.src)" alt="${postDetail.itemName}" />`
                : `<div class="w-full h-full flex items-center justify-center text-gray-300">
                             <svg class="w-20 h-20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                           </div>`
            }
                     <div class="absolute top-4 left-4">
                        <span class="px-3 py-1.5 rounded-full text-sm font-semibold border shadow-sm ${statusColor}">
                            ${statusLabel.toUpperCase()}
                        </span>
                    </div>
                </div>
            </div>

            <!-- Right Column: Details -->
            <div class="flex flex-col h-full">
                <div class="mb-6">
                    <div class="flex items-center gap-2 mb-3">
                        <span class="text-xs font-medium text-primary bg-primary/10 px-2.5 py-1 rounded-md">
                            ${postDetail.itemCategory ? postDetail.itemCategory.charAt(0).toUpperCase() + postDetail.itemCategory.slice(1) : 'Item'}
                        </span>
                        <span class="text-gray-400 text-sm">•</span>
                        <span class="text-sm text-gray-500">Posted on ${postedAgo}</span>
                    </div>
                
                    <h1 class="text-3xl font-extrabold text-gray-900 mb-4 tracking-tight">${postDetail.itemName}</h1>
                    
                    <div class="prose prose-sm max-w-none text-gray-600 mb-6 leading-relaxed">
                        ${postDetail.itemDescription}
                    </div>

                    <div class="bg-gray-50 rounded-xl p-5 border border-gray-100 space-y-3">
                         <div class="flex items-start gap-3">
                            <svg class="w-5 h-5 text-gray-400 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                            <div>
                                <span class="block text-xs font-semibold text-gray-500 uppercase tracking-wider">Location</span>
                                <span class="text-gray-900 font-medium">${postDetail.itemLocation}</span>
                            </div>
                        </div>
                        <div class="flex items-start gap-3">
                             <svg class="w-5 h-5 text-gray-400 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                            <div>
                                <span class="block text-xs font-semibold text-gray-500 uppercase tracking-wider">Date ${isLost ? 'Lost' : 'Found'}</span>
                                <span class="text-gray-900 font-medium">${formattedDate}</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="mt-auto pt-6 border-t border-gray-100">
                    <h3 class="text-sm font-semibold text-gray-900 mb-4 uppercase tracking-wider">Contact Info</h3>
                    <div class="flex flex-col sm:flex-row gap-4">
                        <div class="flex-1 bg-white border border-gray-200 rounded-xl p-4 shadow-sm hover:border-primary/30 transition-colors">
                            <span class="block text-xs text-gray-500 mb-1">Name</span>
                            <span class="font-medium text-gray-900">${postDetail.contactName}</span>
                        </div>
                         <div class="flex-1 bg-white border border-gray-200 rounded-xl p-4 shadow-sm hover:border-primary/30 transition-colors">
                             <span class="block text-xs text-gray-500 mb-1">Email / Phone</span>
                             <div class="font-medium text-gray-900 truncate">
                                <a href="mailto:${postDetail.contactEmail}" class="hover:text-primary transition-colors block">${postDetail.contactEmail}</a>
                                <a href="tel:${postDetail.contactPhone}" class="hover:text-primary transition-colors block text-sm text-gray-600 mt-1">${postDetail.contactPhone}</a>
                             </div>
                        </div>
                    </div>

                     <button id='edit-item' class="flex-none bg-white border border-gray-200 text-gray-500 p-3 rounded-lg hover:bg-gray-50 hover:text-gray-700 transition-colors">
                           Edit Item
                        </button>
    
                
                    <div class="mt-8 flex gap-3">
                         <a href="index.html" class="flex-1 bg-gray-100 text-gray-700 font-semibold py-3 rounded-lg hover:bg-gray-200 transition-colors text-center border border-transparent">
                            Back to Browse
                        </a>
                         <button onclick="window.print()" class="flex-none bg-white border border-gray-200 text-gray-500 p-3 rounded-lg hover:bg-gray-50 hover:text-gray-700 transition-colors">
                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"></path></svg>
                        </button>
                    </div>
                </div>
            </div>
        </div>
        `

        const editItems = document.getElementById('edit-item')

    if(editItems){
        editItems.addEventListener('click', () =>{
            editPopupContainer.classList.remove('hidden')
            editPopupContainer.classList.add('flex');
            editFormContainer.innerHTML = `
                 <form id="editForm" class="space-y-4">
                    <div>
                        <label class="block text-sm font-medium text-gray-700">Item Name</label>
                        <input type="text" name="itemName" value="${postDetail.itemName}" class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm p-2 border">
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700">Description</label>
                        <textarea name="itemDescription" rows="4" class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm p-2 border">${postDetail.itemDescription}</textarea>
                    </div>
                     <div>
                        <label class="block text-sm font-medium text-gray-700">Location</label>
                        <input type="text" name="itemLocation" value="${postDetail.itemLocation}" class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm p-2 border">
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700">Image</label>
                        <input type="file" name="itemImage" value="${postDetail.itemImage}" class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm p-2 border">
                    </div>
                    
                    <div class="flex justify-end pt-4 gap-3">
                        <button type="button" id="cancelEdit" class="text-gray-700 px-4 py-2 hover:bg-gray-100 rounded-lg">Cancel</button>
                        <button type="submit" class="bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary/90">Save Changes</button>
                    </div>
                </form>
            `;

              document.getElementById('editForm').addEventListener('submit',(e) =>{
            e.preventDefault();
            const formData = new FormData(e.target);

          postDetail.itemName = formData.get('itemName');
          postDetail.itemDescription = formData.get('itemDescription');
          postDetail.itemLocation = formData.get('itemLocation');
          postDetail.itemImage = formData.get('itemImage');

          localStorage.setItem('posts', JSON.stringify(posts));
          location.reload();

           document.getElementById('cancelEdit').addEventListener('click', () => {
            editPopupContainer.classList.add('hidden');
            editPopupContainer.classList.remove('flex');
        })
           
        })



        })

      
       
    }
    } else {
        detailContainer.innerHTML = `
            <div class="text-center py-20">
                <h2 class="text-2xl font-bold text-gray-900 mb-2">Item not found</h2>
                <p class="text-gray-500 mb-6">The item you are looking for does not exist or has been removed.</p>
                <a href="index.html" class="inline-flex items-center justify-center px-5 py-2.5 border border-transparent text-sm font-medium rounded-lg text-white bg-primary hover:bg-primary/90 shadow-sm transition-all">
                    Go back home
                </a>
            </div>`;
            
    }

    

    


})