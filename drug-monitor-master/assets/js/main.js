let url = location.host; // e.g. localhost:3000

$("table").rtResponsiveTables(); // responsive table plugin

// ADD drug form
$("#add_drug").submit(function (event) {
    alert($("#name").val() + " sent successfully!");
});

// UPDATE drug form
$("#update_drug").submit(function (event) {
    event.preventDefault();

    var unindexed_array = $(this).serializeArray();
    var data = {};

    $.map(unindexed_array, function (n, i) {
        data[n["name"]] = n["value"];
    });

    var request = {
        url: `http://${url}/api/drugs/${data.id}`, // FIX: use http not https
        method: "PUT",
        data: data,
    };

    $.ajax(request).done(function (response) {
        alert(data.name + " Updated Successfully!");
        window.location.href = "/manage";
    });
});

// DELETE drug
if (window.location.pathname == "/manage") {
    $ondelete = $("table tbody td a.delete");
    $ondelete.click(function () {
        let id = $(this).attr("data-id");

        let request = {
            url: `http://${url}/api/drugs/${id}`, // FIX
            method: "DELETE",
        };

        if (confirm("Do you really want to delete this drug?")) {
            $.ajax(request).done(function (response) {
                alert("Drug deleted Successfully!");
                location.reload();
            });
        }
    });
}

// PURCHASE drug
if (window.location.pathname == "/purchase") {
    $("#drug_days").submit(function (event) {
        event.preventDefault();
        $("#purchase_table").show();

        let days = +$("#days").val();
        alert("Drugs for " + days + " days!");

        // Call purchase API (ví dụ chọn drug id từ select box)
        let drugId = $("#drugSelect").val(); // giả sử có select box id="drugSelect"

        let request = {
            url: `http://${url}/api/drugs/${drugId}/purchase`,
            method: "POST",
        };

        $.ajax(request).done(function (response) {
            alert("Purchase successful for " + response.drug.name);
            location.reload();
        }).fail(function (err) {
            alert("Purchase failed: " + err.responseJSON.message);
        });
    });
}
