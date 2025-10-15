function checkNow() {
  let dayInput = document.getElementById("dayInput").value.trim().toLowerCase();
  let message = "please filled the day";

  if (dayInput == "monday") {
    message = "New week, new focus. Let’s grind";
  } else if (dayInput === "tuesday") {
    message = "Keep pushing. Progress is building.";
  } else if (dayInput === "wednesday") {
    message = "Midweek – don’t slow down now!";
  } else if (dayInput === "thursday") {
    message = "Tired? Good. That means growth.";
  } else if (dayInput === "friday") {
    message = "Finish strong. Earn your weekend.";
  } else if (dayInput === "saturday") {
    message = "Rest smart. Reflect & grow.";
  } else if (dayInput === "sunday") {
    message = "Reset. Realign. Rise again.";
  }
  let result = (document.getElementById("result").textContent = message);
  result;
}
