function fruitClick() {
    let fruit = document.getElementById("fruit").value.toLowerCase()
    let fruitName = document.getElementById("fruitName")
    let fruitDetails = document.getElementById("fruitDetails")
    let noMatchFruit = document.getElementById("noMatchFruit")

    switch (fruit) {
      case "mango":
        fruitName.innerHTML = "Mango";
    fruitDetails.innerHTML =
      "🥭 Mango is known as the king of fruits. It has a sweet and juicy taste. Mango is rich in Vitamin A and Vitamin C. It is widely grown in Bangladesh and India.";
        break;

      case "apple":
        fruitName.innerHTML = "Apple";
        fruitDetails.innerHTML =
          "🍎 Apple is one of the most popular fruits. It contains fiber and antioxidants. Apples help support heart health. They can be eaten fresh or used in desserts.";
        break;

      case "banana":
        fruitName.innerHTML = "Banana";
        fruitDetails.innerHTML =
          "🍌 Banana is a nutritious fruit. It is rich in potassium and carbohydrates. Bananas provide quick energy for the body. They are commonly eaten as a snack.";
        break;

      case "orange":
        fruitName.innerHTML = "Orange";
        fruitDetails.innerHTML =
          "🍊 Orange is a citrus fruit. It is an excellent source of Vitamin C. Oranges help boost the immune system. They are juicy, refreshing, and healthy.";
        break;

        default:
        noMatchFruit.innerHTML = "Fruit not found";
    }
}