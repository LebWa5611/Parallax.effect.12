// Кнопка "Открыть"
$("#btn_start").click(function () {
  $("#message")
    .hide() // сначала скрываем
    .html("Сообщение появится здесь") // меняем текст
    .css({
      background: "linear-gradient(90deg, #ff7e5f, #feb47b, #ff7e5f)",
      "border-radius": "8px",
      padding: "10px",
      "text-align": "center",
    })
    .width(150)
    .height(50)
    .fadeIn(600); // плавное появление
});

// Кнопка "Закрыть"
$("#btn_reset").click(function () {
  $("#message").fadeOut(200);
});

// Клик по сообщению тоже скрывает его
$("#message").on("click", function () {
  $(this).fadeOut(600);
});
