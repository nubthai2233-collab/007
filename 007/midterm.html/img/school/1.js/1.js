function calculateParkingFee(vehicleType, checkInTime, checkOutTime) {
    let totalHours = checkOutTime - checkInTime;
    if (totalHours <= 0) return { riel: 0, dollar: 0 };

    let rate = 0;

    if (vehicleType === "ឡាន") {
        if (totalHours <= 8) {
            rate = 500;
        } else {
            rate = 1000;
        }
    } else if (vehicleType === "ម៉ូតូ") {
        if (totalHours <= 8) {
            rate = 200;
        } else {
            rate = 300;
        }
    }

    let feeRiel = totalHours * rate;
    
    let feeDollar = feeRiel / 4100; 

    return {
        riel: feeRiel,
        dollar: feeDollar.toFixed(2)
    };
}
