$(document).ready(function () {

    $("#calculate").click(function () {

        let hours = $("#hours").val();
        let errorMessage = $("#error");

        errorMessage.text("");
        $("#total").val("");

        if (hours === "" || isNaN(hours) || hours <= 0) {
            errorMessage.text("Please enter a positive number of hours.");
            return;
        }

        let rate = 0.5; // half a can of applesauce per hour
        let total = hours * rate;

        $("#total").val(total + " cans of applesauce");
    });

});
