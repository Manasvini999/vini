var age = 23;
var totalSeats = 100;
var bookedSeats = 60;

function checkEligibility(age) {
    if (age > 18) {
        return true;
    } else {
        return false;
    }
}

function checkAvailability() {
    return totalSeats - bookedSeats;
}

function bookSeat() {
    if (checkEligibility(age)) {
        if (checkAvailability() > 0) {
            console.log("Seats are available");
            bookedSeats++;
            console.log("Seat booked successfully!");
            console.log("Available seats: " + (totalSeats - bookedSeats));
        } else {
            console.log("No seats available");
        }
    } else {
        console.log("Not eligible for booking");
    }
}

bookSeat();
