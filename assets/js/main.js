$(document).ready(function () {
  // Components
  $("#page-loader").html(components.pageLoader);
  $("#header").html(components.header);
  $("#footer").html(components.footer);

  // Active nav
  const page = $("body").data("page");
  $(".nav-link").each(function () {
    if ($(this).data("page") === page) {
      $(this).addClass("active");
    }
  });

  // Form Validation
  $(".contact-form").on("submit", function (e) {
    e.preventDefault();
    if (this.checkValidity()) {
      const modal = new bootstrap.Modal(
        document.getElementById("messageSentModal"),
      );
      modal.show();
      this.reset();
    }
  });
});

$(window).on("load", function () {
  $("#page-loader").fadeOut(300, function () {
    $(this).addClass("d-none");
  });
  $(".root").removeClass("d-none");
  $("body").addClass("loaded");
});
