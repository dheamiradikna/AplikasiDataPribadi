const API_URL = 'http://localhost:8080/api/persons';
let isEditMode = false;
let currentEditNik = null;
let currentDeleteNik = null;
let allDataCache = []; // Cache to allow quick filtering

$(document).ready(function() {
    loadData();

    $('#btnSearch').click(function(e) {
        e.preventDefault();
        renderTable();
    });

    $('#btnAddNew').click(function() {
        showForm();
    });

    $('#btnCancel').click(function() {
        hideForm();
    });

    $('#dataForm').submit(function(e) {
        e.preventDefault();
        saveData();
    });

    $('#confirmDeleteBtn').click(function() {
        if (currentDeleteNik) {
            deleteData(currentDeleteNik);
        }
    });

    // Enter to search support
    $('#searchNik, #searchNama').keypress(function (e) {
        if(e.which === 13) {
            e.preventDefault();
            renderTable();
        }
    });
});

function loadData() {
    const tbody = $('#dataTableBody');
    tbody.html('<tr><td colspan="9" class="text-center text-muted">Memuat data...</td></tr>');

    $.ajax({
        url: API_URL,
        method: 'GET',
        success: function(data) {
            allDataCache = data;
            renderTable();
        },
        error: function(err) {
            tbody.html('<tr><td colspan="9" class="text-center text-danger">Gagal memuat data dari server. Pastikan backend menyala.</td></tr>');
            console.error(err);
        }
    });
}

function renderTable() {
    const tbody = $('#dataTableBody');
    tbody.empty();

    const searchNik = $('#searchNik').val().toLowerCase();
    const searchNama = $('#searchNama').val().toLowerCase();

    let filtered = allDataCache;

    if (searchNik || searchNama) {
        filtered = allDataCache.filter(p => {
            const matchNik = p.nik.toLowerCase().includes(searchNik);
            const matchNama = p.namaLengkap.toLowerCase().includes(searchNama);
            return matchNik && matchNama;
        });
    }

    if (filtered.length === 0) {
        tbody.append('<tr><td colspan="9" class="text-center py-3">Tidak ada data.</td></tr>');
        return;
    }

    filtered.forEach((person, index) => {
        const tr = $('<tr></tr>');
        tr.append(`<td class="text-center">${index + 1}</td>`);
        tr.append(`<td>${person.nik}</td>`);
        tr.append(`<td>${person.namaLengkap}</td>`);
        
        // Age computation
        const age = calculateAge(person.tanggalLahir);
        tr.append(`<td class="text-center">${age}</td>`);
        
        // Date Format
        tr.append(`<td class="text-center">${formatDate(person.tanggalLahir)}</td>`);
        
        tr.append(`<td>${person.jenisKelamin}</td>`);
        tr.append(`<td>${person.alamat}</td>`);
        tr.append(`<td class="text-center">${person.negara}</td>`);
        
        // Actions
        const actionTd = $('<td class="text-center fw-bold"></td>');
        
        const actDetail = $(`<span class="action-link action-detail">Detail</span>`);
        actDetail.click(() => viewDetail(person));
        
        const actEdit = $(`<span class="action-link action-edit">Edit</span>`);
        actEdit.click(() => editData(person));
        
        const actDelete = $(`<span class="action-link action-delete">Delete</span>`);
        actDelete.click(() => promptDelete(person));

        actionTd.append(actDetail, " ", actEdit, " ", actDelete);
        tr.append(actionTd);
        tbody.append(tr);
    });
}

function calculateAge(birthday) {
    if (!birthday) return 0;
    const birthDate = new Date(birthday);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
        age--;
    }
    return age;
}

function formatDate(dateStr) {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    let d = date.getDate().toString().padStart(2, '0');
    let m = months[date.getMonth()];
    let y = date.getFullYear().toString().substr(-2);
    return `${d}-${m}-${y}`;
}

// Form methods
function showForm(title = 'Tambah Data Baru', readOnly = false) {
    $('#formTitleText').text(title);
    $('#mainView').addClass('d-none');
    $('#formView').removeClass('d-none');
    
    if (!isEditMode && !readOnly) $('#dataForm')[0].reset();
    
    if (readOnly) {
        $('#dataForm input, #dataForm select, #dataForm textarea').prop('disabled', true);
        $('#btnSave').addClass('d-none');
    } else {
        $('#dataForm input, #dataForm select, #dataForm textarea').prop('disabled', false);
        $('#btnSave').removeClass('d-none');
        if (isEditMode) {
             $('#nik').prop('disabled', true);
             $('#btnSave').text('Ubah');
        } else {
             $('#btnSave').text('Simpan');
        }
    }
}

function hideForm() {
    $('#formView').addClass('d-none');
    $('#mainView').removeClass('d-none');
    
    $('#dataForm')[0].reset();
    isEditMode = false;
    currentEditNik = null;
    $('#nik').prop('disabled', false);
    $('#dataForm input, #dataForm select, #dataForm textarea').prop('disabled', false);
    $('#btnSave').removeClass('d-none');
}

function viewDetail(person) {
    populateForm(person);
    showForm('Detail Data Pribadi', true);
}

function editData(person) {
    isEditMode = true;
    currentEditNik = person.nik;
    populateForm(person);
    showForm('Edit Data Pribadi', false);
}

function populateForm(person) {
    $('#nik').val(person.nik);
    $('#namaLengkap').val(person.namaLengkap);
    
    // Check radio bindings correctly accommodating case issues
    if (person.jenisKelamin === 'Laki-laki' || person.jenisKelamin === 'Laki-Laki') {
        $('#jkLaki').prop('checked', true);
    } else {
        $('#jkPerempuan').prop('checked', true);
    }
    
    $('#tanggalLahir').val(person.tanggalLahir);
    $('#alamat').val(person.alamat);
    $('#negara').val(person.negara);
}

function saveData() {
    const btnSave = $('#btnSave');
    const originalText = btnSave.html();
    btnSave.html('Menyimpan...').prop('disabled', true);

    const data = {
        nik: $('#nik').val(),
        namaLengkap: $('#namaLengkap').val(),
        jenisKelamin: $('input[name="jenisKelamin"]:checked').val(),
        tanggalLahir: $('#tanggalLahir').val(),
        alamat: $('#alamat').val(),
        negara: $('#negara').val()
    };

    const method = isEditMode ? 'PUT' : 'POST';
    const url = isEditMode ? `${API_URL}/${currentEditNik}` : API_URL;

    $.ajax({
        url: url,
        method: method,
        contentType: 'application/json',
        data: JSON.stringify(data),
        success: function() {
            hideForm();
            loadData(); // Re-fetch to clear cache limits
        },
        error: function(err) {
            alert('Gagal menyimpan data.');
            console.error(err);
        },
        complete: function() {
            btnSave.html(originalText).prop('disabled', false);
        }
    });
}

function promptDelete(person) {
    currentDeleteNik = person.nik;
    $('#deleteNamaSpan').text(person.namaLengkap);
    const deleteModal = new bootstrap.Modal(document.getElementById('deleteModal'));
    deleteModal.show();
}

function deleteData(nik) {
    const btn = $('#confirmDeleteBtn');
    btn.html('Proses...').prop('disabled', true);

    $.ajax({
        url: `${API_URL}/${nik}`,
        method: 'DELETE',
        success: function() {
            const deleteModal = bootstrap.Modal.getInstance(document.getElementById('deleteModal'));
            if(deleteModal) deleteModal.hide();
            loadData();
        },
        error: function(err) {
            alert('Gagal menghapus data.');
            console.error(err);
        },
        complete: function() {
            btn.html('OK').prop('disabled', false);
        }
    });
}
