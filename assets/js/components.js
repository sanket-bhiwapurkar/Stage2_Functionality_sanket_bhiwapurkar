const components = {
  pageLoader: `<div
        class="position-fixed top-0 start-0 w-100 h-100 bg-white d-flex justify-content-center align-items-center"
        style="z-index: 9999;">

        <div class="d-flex gap-2">

            <div class="spinner-grow" style="width: 2.5rem; height: 2.5rem; animation-delay: 0s;" role="status">
            </div>

            <div class="spinner-grow" style="width: 2.5rem; height: 2.5rem; animation-delay: .15s;" role="status">
            </div>

            <div class="spinner-grow" style="width: 2.5rem; height: 2.5rem; animation-delay: .3s;" role="status">
            </div>

        </div>

    </div>`,
  header: `
<nav class="navbar navbar-expand-lg bg-light px-3">
    <div class="container-fluid">

        <a class="navbar-brand text-primary fw-bold" href="index.html">
            <img src="assets/icons/favicon.svg" class="logo" alt="">
            CA Department
        </a>

        <button class="navbar-toggler ms-auto" type="button" data-bs-toggle="collapse"
            data-bs-target="#navbarNavDropdown">
            <span class="navbar-toggler-icon"></span>
        </button>

        <div class="collapse navbar-collapse" id="navbarNavDropdown">
            <ul class="navbar-nav mx-sm-auto">

                <li class="nav-item">
                    <a class="nav-link" href="index.html" data-page="home">
                        <i class="bi bi-house-door-fill mx-1"></i>Home
                    </a>
                </li>

                <li class="nav-item">
                    <a class="nav-link" href="about.html" data-page="about">
                        <i class="bi bi-info-circle-fill mx-1"></i>About
                    </a>
                </li>

                <li class="nav-item">
                    <a class="nav-link" href="events.html" data-page="events">
                        <i class="bi bi-calendar-event-fill mx-1"></i>Events
                    </a>
                </li>

                <li class="nav-item">
                    <a class="nav-link" href="gallery.html" data-page="gallery">
                        <i class="bi bi-image-fill mx-1"></i>Gallery
                    </a>
                </li>

                <li class="nav-item">
                    <a class="nav-link" href="contact.html" data-page="contact">
                        <i class="bi bi-envelope-fill mx-1"></i>Contact
                    </a>
                </li>

            </ul>
        </div>

        <div class="d-none d-lg-flex align-items-center gap-2 ms-md-5 border-start ps-1">
            <span id="temperature">
                <i class="bi bi-thermometer-half mx-1"></i> Loading...
            </span>
        </div>
    </div>
</nav>
`,

  footer: `<footer class="p-3 p-md-5 bg-light">
    <div class="container-fluid text-primary">
        <div class="row">
            <div class="col-6 col-md-3 mb-3">
                <h5 class="mb-2">CA Department</h5>
                <p class="text-body-secondary small border-start ps-3">
                    <strong>Empowering students</strong> in computer applications through events, workshops, and innovation.
                </p>
            </div>

            <div class="col-6 col-md-2 mb-3">
                <h5>Quick Links</h5>
                <ul class="nav flex-column">
                    <li class="nav-item mb-2"><a href="index.html" class="nav-link p-0 text-body-secondary">Home</a></li>
                    <li class="nav-item mb-2"><a href="about.html" class="nav-link p-0 text-body-secondary">About</a></li>
                    <li class="nav-item mb-2"><a href="events.html" class="nav-link p-0 text-body-secondary">Events</a></li>
                    <li class="nav-item mb-2"><a href="gallery.html" class="nav-link p-0 text-body-secondary">Gallery</a></li>
                    <li class="nav-item mb-2"><a href="contact.html" class="nav-link p-0 text-body-secondary">Contact</a></li>
                </ul>
            </div>

            <div class="col-6 col-md-2 mb-3">
                <h5>Activities</h5>
                <ul class="nav flex-column">
                    <li class="nav-item mb-2"><span class="nav-link disabled p-0 text-body-secondary">Workshops</span></li>
                    <li class="nav-item mb-2"><span class="nav-link disabled p-0 text-body-secondary">Hackathons</span></li>
                    <li class="nav-item mb-2"><span class="nav-link disabled p-0 text-body-secondary">Projects</span></li>
                    <li class="nav-item mb-2"><span class="nav-link disabled p-0 text-body-secondary">Tech Talks</span></li>
                </ul>
            </div>

            <div class="col-md-5 mb-3">
                <a href="index.html" class="d-flex align-items-center mb-3 text-decoration-none">
                    <img src="assets/icons/favicon.svg" class="logo" alt="">
                </a>
                <h5>Stay Connected</h5>
                <p>Get updates on events and activities.</p>
                <div class="d-flex flex-column flex-sm-row w-100 gap-2">
                    <input type="email" class="form-control" placeholder="Email address">
                    <button class="btn btn-primary" type="button">Subscribe</button>
                </div>
            </div>
        </div>

        <div class="d-flex flex-column flex-sm-row justify-content-between py-4 border-top">
            <p>© 2026 Computer Applications Department. All rights reserved.</p>
        </div>
    </div>
</footer>`,
};
