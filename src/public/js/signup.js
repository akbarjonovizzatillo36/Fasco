console.log('FASCO – signup.js loaded');

// Image preview
const inputFile = document.getElementById('input-file');
const previewImg = document.getElementById('previewImg');
const uploadName = document.querySelector('.upload-name');

if (inputFile) {
    inputFile.addEventListener('change', function () {
        const file = this.files[0];
        if (file) {
            uploadName.value = file.name;
            const reader = new FileReader();
            reader.onload = function (e) {
                previewImg.src = e.target.result;
            };
            reader.readAsDataURL(file);
        }
    });
}

// Password match check
const signupBtn = document.querySelector('.signup-btn');
if (signupBtn) {
    signupBtn.addEventListener('click', function (e) {
        const password = document.querySelector('.member-password')?.value;
        const confirm = document.querySelector('.confirm-password')?.value;
        if (password !== confirm) {
            e.preventDefault();
            alert('Passwords do not match!');
        }
    });
}
