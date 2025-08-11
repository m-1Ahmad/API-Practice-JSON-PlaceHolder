document.addEventListener('DOMContentLoaded', () => {
    const fetchButton = document.getElementById('fetch');
    const clear = document.getElementById('clear');
    const postContainer = document.getElementById('postContainer')
    const loading = document.getElementById('loading');

    const modal = document.getElementById('updateModal');
    const updateForm = document.getElementById('updatePostForm');
    const closeModal = document.getElementById('close');

    const postApi = 'https://jsonplaceholder.typicode.com/posts';
    fetchButton.addEventListener('click', fetchPosts);
    clear.addEventListener('click', clearData);
    closeModal.addEventListener('click', closedModal);
    window.addEventListener('click', (event) => {
        if(event.target === modal){
            closeModal();
        }
    });
    updateForm.addEventListener('submit', handleUpdate);
    function fetchPosts(){
        loading.style.display = 'block';
        postContainer.innerHTML = '';

        $.ajax({
            url: postApi,
            type: 'GET',
            dataType: 'json',
            success: function(posts){
                displayPosts(posts);
            },
            error: function(xhr, status, error){
                console.log(status + 'Error ' + error );
            },
            complete: function(){
                loading.style.display = 'none';
            }
        })
    }

    function displayPosts(posts){
        if(!posts || posts.length === 0){
            postContainer.innerHTML = '<p class="error">No Posts Found</p>';
            return;
        }
        posts.forEach(post => {
            const postCard = document.createElement('div');
            postCard.className = 'post-card';
            postCard.dataset.postId = post.id;

            postCard.innerHTML = `
            <h2 class="post-name">${post.title}</h2>
            <div class="post-details">
                <p><strong>ID:</strong>${post.id}</p>
                <p><strong>UserID:</strong>${post.userId}</p>
                <p><strong>Body:</strong>${post.body}</p>
            </div>
            <div class="post-actions">
                <button class="action-btn update-btn" data-id="${post.id}">Update</button>
                <button class="action-btn delete-btn" data-id="${post.id}">Delete</button>
            </div>
            `;
            postContainer.appendChild(postCard);
            const updateBtn = postCard.querySelector('update-btn');
            const deleteBtn = postCard.querySelector('delete-btn');
            updateBtn.addEventListener('click', () => openUpdateModal(post));
            deleteBtn.addEventListener('click', () => deletePost(post.id));
        });
    }
    function clearData(){
        postContainer.innerHTML = '';
    }
    function openUpdateModal(post){
        document.getElementById('id').value = post.id;
        document.getElementById('userId').value = post.userIdd;
        document.getElementById('title').value = post.title;
        document.getElementById('body').value = post.body;
        
        modal.style.display = 'block';
    }
    function closedModal(){
        modal.style.display = 'none';
    }
    function handleUpdate(event){
        event.preventDefault();
        const id = document.getElementById('id').value;
        const updatedPost = {
            id: id,
            title: document.getElementById('title').value,
            body: document.getElementById('body').value,
            userId: document.getElementById('userId').value
        }
        updatePost(id, updatedPost);
    }
    function updatePost(id, updatedPost){
        loading.style.display = 'block';

        $.ajax({
            url: `${postApi}/${id}`,
            type: 'PUT',
            data: JSON.stringify(updatedPost),
            contentType: 'application/json',
            dataType: 'json',
            success: function(){
                closeModal();
                showSuccess("Post updated successfully");
                fetchPosts();
            },
            error: function(xhr, status, error){
                showError("Error Updating Post" + error)
            },
            complete: function(){
                loading.style.display = 'none';
            }
        });
    }
    function showSuccess(message) {
        const successElement = document.createElement('div');
        successElement.className = 'success';
        successElement.textContent = message;
        postContainer.insertBefore(successElement, usersContainer.firstChild);
        setTimeout(() => {
            successElement.remove();
        }, 3000);
    }
    function showError(message) {
        if (usersContainer.children.length === 0) {
            usersContainer.innerHTML = `<p class="error">${message}</p>`;
        } 
        else{
            const errorElement = document.createElement('div');
            errorElement.className = 'error';
            errorElement.textContent = message;
            postContainer.insertBefore(errorElement, usersContainer.firstChild);
            setTimeout(() => {
                errorElement.remove();
            }, 5000);
        }
    }

});