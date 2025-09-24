function malumotYigish() {
    let ism = prompt("Ismingizni kiriting:");
    let familiya = prompt("Familiyangizni kiriting:");
    let yosh = prompt("Yoshingizni kiriting:");

    let foydalanuvchi = {
      name: ism,
      surname: familiya,
      age: yosh,
      status: ""
    };

    if (yosh < 18) {
      foydalanuvchi.status = "Voyaga yetmagan";
    } else {
      foydalanuvchi.status = "Voyaga yetgan";
    }

    console.log(foydalanuvchi);
  }