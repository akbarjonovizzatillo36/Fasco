console.log('FASCO – products.js loaded');

const openBtn  = document.getElementById('openCreateBtn');
const closeBtn  = document.getElementById('closeCreateBtn');
const closeBtn2 = document.getElementById('closeCreateBtn2');
const panel    = document.getElementById('createPanel');

if (openBtn) {
    openBtn.addEventListener('click', function () {
        panel.classList.add('open');
        panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
}
function closePanel() { if (panel) panel.classList.remove('open'); }
if (closeBtn)  closeBtn.addEventListener('click', closePanel);
if (closeBtn2) closeBtn2.addEventListener('click', closePanel);

// Image previews
document.querySelectorAll('.img-upload-box input[type="file"]').forEach(function (input) {
    input.addEventListener('change', function () {
        const file = this.files[0];
        if (!file) return;
        const idx  = this.dataset.index;
        const img  = document.getElementById('prev-' + idx);
        const reader = new FileReader();
        reader.onload = function (e) {
            if (img) {
                img.src = e.target.result;
                img.style.cssText = 'width:100%;height:100%;object-fit:cover';
            }
        };
        reader.readAsDataURL(file);
    });
});

// Update status
function updateProductStatus(id, el) {
    const status = el.value;
    el.className = 'status-select ' + status.toLowerCase();
    axios.post('/admin/product/' + id, { productStatus: status })
        .then(() => showToast('Status → ' + status))
        .catch(() => showToast('Update failed!', true));
}

// Toast
function showToast(msg, err) {
    const t = document.createElement('div');
    t.textContent = msg;
    Object.assign(t.style, {
        position:'fixed', bottom:'32px', right:'32px',
        background: err ? '#e53935' : '#b8975a',
        color: err ? '#fff' : '#0d0d0d',
        padding:'12px 24px', fontSize:'12px',
        letterSpacing:'1px', fontFamily:'DM Sans,sans-serif',
        zIndex:'9999', boxShadow:'0 8px 24px rgba(0,0,0,0.4)',
    });
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 2800);
}
