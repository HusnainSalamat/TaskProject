$(function () {
    loadProducts();

    let timer;
    $("#search").keyup(function () {
        clearTimeout(timer);
        timer = setTimeout(loadProducts, 400);
    });

    $("#productForm").submit(function (e) {
        e.preventDefault();
        saveProduct();
    });
});

$(document).ajaxStart(() => $("#loader").removeClass("d-none"));
$(document).ajaxStop(() => $("#loader").addClass("d-none"));

function loadProducts() {
    $.get("/Products/GetAll", { search: $("#search").val() }, function (data) {
        let rows = "";
        $.each(data, function (i, p) {
            rows += `
            <tr>
                <td>${p.code}</td>
                <td>${p.name}</td>
                <td>${p.price}</td>
                <td>
                    <button class="btn btn-warning btn-sm" onclick="edit(${p.id})">Edit</button>
                    <button class="btn btn-danger btn-sm" onclick="del(${p.id})">Delete</button>
                </td>
            </tr>`;
        });
        $("#productTable").html(rows);
    });
}

function openModal(isEdit = false) {
    if (!isEdit) {
        clearForm();
    }

    $("#modalTitle").text(isEdit ? "Edit Product" : "Add Product");
    new bootstrap.Modal('#productModal').show();
}


function saveProduct() {
    let btn = $("#productForm button[type='submit']");
    btn.prop("disabled", true);

    let data = {
        Id: $("#Id").val(),
        Code: $("#Code").val(),
        Name: $("#Name").val(),
        Price: $("#Price").val()
    };

    if (!data.Id) {
        $.post("/Products/Create", data)
            .done(() => {
                toastr.success("Product added");
                bootstrap.Modal.getInstance('#productModal').hide();
                loadProducts();
            })
            .fail(res => showErrors(res.responseJSON))
            .always(() => btn.prop("disabled", false));
    }
    else {
        $.ajax({
            url: "/Products/Update",
            type: "PUT",
            contentType: "application/json",
            data: JSON.stringify(data),
            success: function () {
                toastr.success("Product updated");
                bootstrap.Modal.getInstance('#productModal').hide();
                loadProducts();
            },
            error: function (res) {
                showErrors(res.responseJSON);
            },
            complete: function () {
                btn.prop("disabled", false);
            }
        });
    }
}


function edit(id) {
    $.get("/Products/Edit", { id }, function (p) {
        $("#Id").val(p.id);
        $("#Code").val(p.code);
        $("#Name").val(p.name);
        $("#Price").val(p.price);
        openModal(true);
    });
}

function del(id) {
    if (!confirm("Are you sure?")) return;
    $.post("/Products/Delete", { id }, function () {
        toastr.success("Deleted");
        loadProducts();
    });
}

function clearForm() {
    $("#Id").val("");
    $("#Code").val("");
    $("#Name").val("");
    $("#Price").val("");

    $(".text-danger").text("");
    $(".form-control").removeClass("is-invalid");
}


function showErrors(errors) {
    $(".text-danger").text("");
    $(".form-control").removeClass("is-invalid");

    for (let k in errors) {
        $("#" + k + "Error").text(errors[k][0]);
        $("#" + k).addClass("is-invalid");
    }
}
