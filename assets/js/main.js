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

  // Slide to Top
  $(window).on("scroll", function () {
    if ($(this).scrollTop() > 300) {
      $("#goTopBtn").addClass("show");
    } else {
      $("#goTopBtn").removeClass("show");
    }
  });

  $("#goTopBtn").on("click", function (e) {
    e.preventDefault();

    $("html, body").animate(
      {
        scrollTop: 0,
      },
      500,
    );
  });

  // Temperature
  async function loadTemperature() {
    // Bangalore's coordinates
    const latitude = 12.9716;
    const longitude = 77.5946;

    const url =
      `https://api.open-meteo.com/v1/forecast` +
      `?latitude=${latitude}` +
      `&longitude=${longitude}` +
      `&current=temperature_2m`;

    try {
      const response = await fetch(url);
      const data = await response.json();

      const temperature = Math.round(data.current.temperature_2m);

      $("#temperature").html(
        `<i class="bi bi-thermometer-half mx-1"></i>${temperature}°C`,
      );
    } catch (error) {
      $("#temperature").html(`<i class="bi bi-thermometer-half mx-1"></i>--°C`);
    }
  }

  loadTemperature();
});

$(window).on("load", function () {
  $("#page-loader").fadeOut(300, function () {
    $(this).addClass("d-none");
  });
  $(".root").removeClass("d-none");
  $("body").addClass("loaded");
});

// Initialise AOS
AOS.init({
  duration: 1000,
  once: true,
});
