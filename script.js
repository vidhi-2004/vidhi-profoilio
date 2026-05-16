// Cursor
      const cur = document.getElementById("cursor");
      document.addEventListener("mousemove", (e) => {
        cur.style.left = e.clientX + "px";
        cur.style.top = e.clientY + "px";
      });
      document.querySelectorAll("a,button,.proj-card,.chip").forEach((el) => {
        el.addEventListener(
          "mouseenter",
          () => (cur.style.transform = "translate(-50%,-50%) scale(2.5)"),
        );
        el.addEventListener(
          "mouseleave",
          () => (cur.style.transform = "translate(-50%,-50%) scale(1)"),
        );
      });

      // Nav scroll
      const nav = document.getElementById("nav");
      window.addEventListener("scroll", () =>
        nav.classList.toggle("scrolled", scrollY > 40),
      );

      // Hamburger
      const ham = document.getElementById("ham");
      const nl = document.getElementById("navLinks");
      ham.addEventListener("click", () => nl.classList.toggle("open"));
      nl.querySelectorAll("a").forEach((a) =>
        a.addEventListener("click", () => nl.classList.remove("open")),
      );

      // Active nav
      const secs = [...document.querySelectorAll("section[id]")];
      const navAs = [...document.querySelectorAll(".nav-links a")];
      window.addEventListener("scroll", () => {
        let cur = "";
        secs.forEach((s) => {
          if (scrollY >= s.offsetTop - 130) cur = s.id;
        });
        navAs.forEach((a) =>
          a.classList.toggle("active", a.getAttribute("href") === "#" + cur),
        );
      });

      // Scroll reveal
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add("visible");
              obs.unobserve(e.target);
            }
          });
        },
        { threshold: 0.1 },
      );
      document.querySelectorAll(".reveal").forEach((el) => obs.observe(el));
   