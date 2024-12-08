
$(function () {

    const $placeholder = $("#replace_with_navbar");

    if ($placeholder.length) {
        $.get('nav.html')
            .done((data) => {
                const $newElem = $("<div>").html(data);
                $placeholder.replaceWith($newElem);
                console.log("Navbar loaded successfully.");
            })
            .fail((jqXHR, textStatus, errorThrown) => {
                console.error(`Failed to fetch nav.html: ${textStatus} - ${errorThrown}`);
            });
    } else {
        console.error("Placeholder script tag not found.");
    }
});
