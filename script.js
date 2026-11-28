function register(eventName) {
  const student = prompt("Enter your name to register:");

  if (student && student.trim() !== "") {
    alert(
      "Thank you " + student +
      "! Your registration request for " +
      eventName + " has been received."
    );
  } else {
    alert("Please enter your name.");
  }
}