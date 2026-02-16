document.addEventListener("DOMContentLoaded", () => {
    const itemsContainer = document.getElementById("items-container");
    const emptyState = document.getElementById("empty-state");
    const posts = JSON.parse(localStorage.getItem("posts")) || [];
    const savedPosts = JSON.parse(localStorage.getItem("savedPosts")) || [];

    const searchBtn = document.getElementById("search");
    const searchInput = document.getElementById("search-input");

    searchBtn.addEventListener('click', () => {
        const searchTerm = searchInput.value.trim().toLowerCase();
        const filteredPosts = posts.filter(post =>
            post.itemName.toLowerCase().includes(searchTerm) ||
            post.itemDescription.toLowerCase().includes(searchTerm)
        );
        renderItems(filteredPosts);
    });

    itemsContainer.addEventListener("click", (e) => {
        const btn = e.target.closest('.save-btn');
        if (!btn) return;

        const postId = btn.dataset.id;
        const index = savedPosts.indexOf(postId);

        if (index === -1) {
            savedPosts.push(postId);
            btn.classList.add('fill-current', 'text-primary');
        } else {
            savedPosts.splice(index, 1);
            btn.classList.remove('fill-current', 'text-primary');
        }

        localStorage.setItem('savedPosts', JSON.stringify(savedPosts));
    });



    function renderItems() {
        itemsContainer.innerHTML = '';

        if (posts.length === 0) {
            itemsContainer.classList.add('hidden');
            emptyState.classList.remove('hidden');
            return;
        } else {
            itemsContainer.classList.remove('hidden');
            emptyState.classList.add('hidden');
        }

        // Sort posts by date (newest first)
        const sortedPosts = [...posts].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

        sortedPosts.forEach(post => {

            const itemCard = document.createElement("div");
            itemCard.classList.add("group", "block", "h-full");
            const isLost = post.status === 'lost';
            const statusColor = isLost ? 'bg-red-50 text-red-700 border-red-100' : 'bg-emerald-50 text-emerald-700 border-emerald-100';
            const statusLabel = isLost ? 'Lost' : 'Found';

            // Format date relative or absolute
            const dateObj = new Date(post.createdAt);
            const formattedDate = dateObj.toLocaleDateString("en-US", { month: 'short', day: 'numeric', year: 'numeric' });
            const isSaved = savedPosts.includes(post.id.toString());
            const fill = isSaved ? 'fill-current text-primary' : 'fill-none text-gray-500';

            itemCard.innerHTML = `
            <div class="bg-card rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 h-full flex flex-col group-hover:-translate-y-1">
            
                <!-- Image Container -->
                <div class="relative w-full aspect-[4/3] bg-gray-100 overflow-hidden">
                    ${post.itemImage
                    ? `<img src="${post.itemImage}" loading="lazy" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" alt="${post.itemName}" />`
                    : `<div class="w-full h-full flex items-center justify-center text-gray-300">
                             <svg class="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                           </div>`
                }
                    <div class="absolute top-3 left-3">
                        <span class="px-2.5 py-1 rounded-full text-xs font-semibold border shadow-sm ${statusColor}">
                            ${statusLabel.toUpperCase()}
                        </span>
                    </div>
                    <button data-id='${post.id}' id='save-btn'  class=" save-btn ${fill} absolute top-3 right-3 p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-sm hover:text-primary transition-all hover:scale-110 active:scale-95 group/save">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4">
                            <path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/>
                        </svg>
                    </button>
                </div>
                
                <!-- Content -->
                <div class="p-5 flex-1 flex flex-col">
                    <div class="flex items-center justify-between gap-2 mb-2">
                         <span class="text-xs font-medium text-primary bg-primary/5 px-2 py-0.5 rounded-md">
                            ${post.itemCategory ? post.itemCategory.charAt(0).toUpperCase() + post.itemCategory.slice(1) : 'Item'}
                        </span>
                        <span class="text-xs text-muted-foreground">${formattedDate}</span>
                    </div>
                    
                    <h3 class="font-bold text-xl text-gray-900 mb-2 line-clamp-1 group-hover:text-primary transition-colors">${post.itemName}</h3>
                    
                    <p class="text-sm text-muted-foreground line-clamp-2 mb-4 flex-1">
                        ${post.itemDescription}
                    </p>
                    
                    <div class="flex items-center text-xs text-gray-500 pt-4 border-t border-gray-50 mt-auto">
                        <svg class="h-3.5 w-3.5 mr-1.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                        <span class="truncate max-w-[200px]">${post.itemLocation}</span>
                    </div>

                        <div class='py-3'>
                        <a href='item-detail.html?id=${post.id}'>
                        <button class=' bg-primary text-white w-full rounded-full  p-2 px-3'>
                            View detatils
                        </button>
                        </a>
                        </div>
                    </div>
                </div>
            `;
            itemsContainer.appendChild(itemCard);

        });
    }


    renderItems()


});