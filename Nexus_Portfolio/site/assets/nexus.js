/* NEXUS: no network dependencies; all workflow data is illustrative. */
(() => {
  "use strict";
  const domains = [
    [
      "Cloud",
      "01",
      "Elastic infrastructure",
      "Design scalable networks, compute, identity and infrastructure as code.",
      "aws",
      "/case-studies/aws-infrastructure-automation/",
      "VPC \u00b7 IAM \u00b7 Terraform \u00b7 AWS",
      "Provision VPC",
      "Validate IAM policy",
      "Plan infrastructure",
      "Apply approved changes",
      "Verify service reachability",
    ],
    [
      "DevOps",
      "02",
      "Continuous delivery",
      "Connect source control to reproducible builds, testing, releases and GitOps.",
      "jenkins",
      "/case-studies/automated-software-delivery/",
      "GitHub \u00b7 Jenkins \u00b7 Docker \u00b7 Argo CD",
      "Fetch commit",
      "Build container",
      "Run checks",
      "Reconcile desired state",
      "Verify rollout",
    ],
    [
      "SRE",
      "03",
      "Reliability by design",
      "Define service objectives, observe golden signals and recover from incidents.",
      "prometheus",
      "/case-studies/observability-incident-response/",
      "SLO \u00b7 Prometheus \u00b7 Grafana",
      "Detect error budget burn",
      "Inspect telemetry",
      "Identify regression",
      "Rollback deployment",
      "Confirm SLO recovery",
    ],
    [
      "DevSecOps",
      "04",
      "Security throughout delivery",
      "Shift security left through code analysis, image scanning and policy gates.",
      "trivy",
      "/case-studies/devsecops-pipeline/",
      "SonarQube \u00b7 Trivy \u00b7 Policy",
      "Analyze source",
      "Scan image",
      "Block vulnerable artifact",
      "Rebuild with patched base",
      "Verify security gate",
    ],
    [
      "AIOps",
      "05",
      "Intelligent operations",
      "Illustrative workflow for correlating alerts, investigating anomalies and reviewing remediation.",
      "ai",
      "/case-studies/ai-assisted-kubernetes-troubleshooting/",
      "Telemetry \u00b7 Correlation \u00b7 Human review",
      "Collect signals",
      "Correlate alerts",
      "Suggest root cause",
      "Review remediation",
      "Confirm incident recovery",
    ],
    [
      "MLOps",
      "06",
      "Model delivery and inference",
      "Illustrative workflow for versioned model artifacts, validation, deployment and inference monitoring.",
      "python",
      "/case-studies/scalable-ai-inference/",
      "Model artifact \u00b7 CI \u00b7 Kubernetes",
      "Validate model artifact",
      "Build inference image",
      "Evaluate baseline",
      "Deploy canary",
      "Check latency and drift signals",
    ],
    [
      "Platform",
      "07",
      "Developer enablement",
      "Illustrative self-service golden path with reusable templates and guardrails.",
      "kubernetes",
      "/projects/aws-eks-devsecops-gitops/",
      "Golden path \u00b7 Helm \u00b7 GitOps",
      "Select service template",
      "Validate configuration",
      "Create namespace",
      "Reconcile service",
      "Return service endpoint",
    ],
    [
      "Cybersecurity",
      "08",
      "Defense in depth",
      "Illustrative cloud security workflow for least privilege, vulnerability response and audit trails.",
      "security",
      "/case-studies/devsecops-pipeline/",
      "IAM \u00b7 Network policy \u00b7 Audit",
      "Review access policy",
      "Detect excessive permission",
      "Restrict access",
      "Validate network policy",
      "Record audit evidence",
    ],
  ];
  const $ = (s) => document.querySelector(s),
    $$ = (s) => Array.from(document.querySelectorAll(s)),
    root = document.documentElement,
    reduce = matchMedia("(prefers-reduced-motion: reduce)");
  let paused = root.dataset.nxPaused === "true" || reduce.matches;
  root.dataset.nxPaused = String(paused);
  if (!paused) {
    $(".nx-intro")?.classList.add("nx-enter");
    $(".nx-visual")?.classList.add("nx-enter-late");
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (es) =>
          es.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add("nx-visible");
              io.unobserve(e.target);
            }
          }),
        { threshold: 0.12 },
      );
      $$(".nx-reveal").forEach((x) => io.observe(x));
    }
  }
  const hero = $(".nx-hero");
  if (hero && !reduce.matches) {
    let queued = false, lastScrollOffset = -1;
    addEventListener(
      "scroll",
      () => {
        if (!queued) {
          queued = true;
          requestAnimationFrame(() => {
            if (!paused) {
              const offset = Math.max(0, Math.min(28, scrollY * 0.055));
              if (offset !== lastScrollOffset) {
                hero.style.setProperty("--nx-scroll", offset + "px");
                lastScrollOffset = offset;
              }
            }
            queued = false;
          });
        }
      },
      { passive: true },
    );
    if (matchMedia("(pointer:fine)").matches) {
      hero.addEventListener("pointermove", (e) => {
        if (paused) return;
        const r = hero.getBoundingClientRect();
        hero.style.setProperty("--nx-mx", ((e.clientX - r.left) / r.width) * 100 + "%");
        hero.style.setProperty("--nx-my", ((e.clientY - r.top) / r.height) * 100 + "%");
      });
      hero.addEventListener("pointerleave", () => {
        hero.style.removeProperty("--nx-mx");
        hero.style.removeProperty("--nx-my");
      });
    }
  }
  const scene = $("#nx-scene"),
    canvas = $("#nx-canvas");
  let wake = () => {},
    selected = 0;
  const motion = $("#nx-motion");
  function syncMotion() {
    root.dataset.nxPaused = String(paused);
    if (motion) {
      motion.textContent = paused ? "Resume motion" : "Pause motion";
      motion.setAttribute("aria-pressed", String(paused));
    }
    wake();
  }
  if (motion)
    motion.onclick = () => {
      paused = !paused;
      try {
        localStorage.setItem("sk-motion", paused ? "paused" : "running");
      } catch (e) {}
      syncMotion();
    };
  reduce.addEventListener?.("change", () => {
    if (reduce.matches) {
      paused = true;
      syncMotion();
    }
  });
  if (scene && canvas) {
    const ctx = canvas.getContext("2d");
    if (ctx) {
      let W = 0,
        H = 0,
        D = 1,
        yaw = 0.28,
        pitch = 0.34,
        zoom = 1,
        drag = null,
        raf = 0,
        visible = true,
        last = 0,
        clock = 0;
      const palette = [
        "#ffb240",
        "#58d6ff",
        "#42ffbd",
        "#ff658f",
        "#aa88ff",
        "#ff77de",
        "#4d99ff",
        "#ffe36c",
      ];
      const logos = domains.map((d, i) => {
        const im = new Image();
        im.src = $$(".nx-domain img")[i]?.getAttribute("src") || "/assets/tech/" + d[4] + ".svg";
        im.onload = () => wake();
        return im;
      });
      const orbit = domains.map((d, i) => {
        let a = (i * Math.PI) / 4 + 0.2;
        return [Math.cos(a) * 2.22, i % 2 ? 0.45 : -0.1, Math.sin(a) * 2.22];
      });
      const verts = [
        [-1, -1, -1],
        [1, -1, -1],
        [1, 1, -1],
        [-1, 1, -1],
        [-1, -1, 1],
        [1, -1, 1],
        [1, 1, 1],
        [-1, 1, 1],
      ];
      const faces = [
        [0, 1, 2, 3],
        [4, 7, 6, 5],
        [0, 4, 5, 1],
        [3, 2, 6, 7],
        [0, 3, 7, 4],
        [1, 5, 6, 2],
      ];
      const edges = [
        [0, 1],
        [1, 2],
        [2, 3],
        [3, 0],
        [4, 5],
        [5, 6],
        [6, 7],
        [7, 4],
        [0, 4],
        [1, 5],
        [2, 6],
        [3, 7],
      ];
      function project(p) {
        const ca = Math.cos(yaw),
          sa = Math.sin(yaw),
          cb = Math.cos(pitch),
          sb = Math.sin(pitch);
        let x = p[0] * ca - p[2] * sa,
          z = p[0] * sa + p[2] * ca,
          y = p[1] * cb - z * sb,
          zz = p[1] * sb + z * cb;
        let scale = (Math.min(W / 6.5, H / 4.9) * zoom * 7) / (7 - zz);
        return { x: W / 2 + x * scale, y: H * 0.43 - y * scale, z: zz, s: scale };
      }
      function path(ps, close = false) {
        ctx.beginPath();
        ps.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)));
        if (close) ctx.closePath();
      }
      function wire(a, b, color, width = 1) {
        ctx.strokeStyle = color;
        ctx.lineWidth = width;
        path([a, b]);
        ctx.stroke();
      }
      function cube(center, size, color, core = false) {
        const p = verts.map((v) => project(v.map((x, j) => x * size + center[j])));
        const fs = faces
          .map((f, i) => ({ p: f.map((n) => p[n]), z: f.reduce((a, n) => a + p[n].z, 0) / 4, i }))
          .sort((a, b) => a.z - b.z);
        for (const f of fs) {
          path(f.p, true);
          ctx.fillStyle = color + ["18", "30", "20", "65", "35", "45"][f.i];
          ctx.fill();
          ctx.strokeStyle = color + (core ? "cc" : "9a");
          ctx.lineWidth = core ? 1.5 : 1;
          ctx.stroke();
        }
        if (core) {
          for (const [a, b] of edges) wire(p[a], p[b], color + "bb", 1.2);
        }
      }
      function label(p, name, col, i) {
        const light = root.dataset.theme === "light",
          font = W < 480 ? 9 : 11;
        ctx.font = `650 ${font}px system-ui`;
        const width = ctx.measureText(name).width + 17;
        let x = Math.max(width / 2 + 3, Math.min(W - width / 2 - 3, p.x)),
          y = p.y + (i % 2 ? -25 : 32);
        ctx.fillStyle = light ? "#f8fbff" : "#101b2b";
        ctx.strokeStyle = i === selected ? col : light ? "#b5c6da" : "#344760";
        ctx.lineWidth = i === selected ? 1.6 : 1;
        ctx.beginPath();
        if (ctx.roundRect) ctx.roundRect(x - width / 2, y - 11, width, 22, 5);
        else ctx.rect(x - width / 2, y - 11, width, 22);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = light ? "#203752" : "#e6efff";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(name, x, y);
      }
      function draw() {
        if (!W || !H) return;
        const light = root.dataset.theme === "light";
        ctx.setTransform(D, 0, 0, D, 0, 0);
        ctx.clearRect(0, 0, W, H);
        const center = project([0, 0, 0]);
        const gradient = ctx.createRadialGradient(
          center.x,
          center.y,
          1,
          center.x,
          center.y,
          Math.min(W, H) * 0.46,
        );
        gradient.addColorStop(0, light ? "#a8b9db5c" : "#e75a7333");
        gradient.addColorStop(1, "#00000000");
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, W, H);
        for (let i = 0; i < 62; i++) {
          let x = (((i * 173.13) % 1000) / 1000) * W,
            y = (((i * 283.77) % 1000) / 1000) * H;
          ctx.fillStyle = light ? "#6584a326" : "#8ecae742";
          ctx.beginPath();
          ctx.arc(x, y, i % 11 === 0 ? 1.5 : 0.65, 0, Math.PI * 2);
          ctx.fill();
        }
        // World-space floor and multiple orbital paths, perspective transformed on every frame.
        for (let i = -3; i <= 3; i++) {
          wire(project([i, -1.08, -3]), project([i, -1.08, 3]), light ? "#aac0d442" : "#6a9cc024");
          wire(project([-3, -1.08, i]), project([3, -1.08, i]), light ? "#aac0d442" : "#6a9cc024");
        }
        for (let ring = 0; ring < 3; ring++) {
          const pts = Array.from({ length: 97 }, (_, i) => {
            let a = (i / 96) * Math.PI * 2,
              r = 1.35 + ring * 0.53;
            return project([r * Math.cos(a), -0.72 + ring * 0.17, r * Math.sin(a)]);
          });
          path(pts);
          ctx.strokeStyle = light ? "#6086b055" : "#72a5d94a";
          ctx.lineWidth = 1;
          ctx.stroke();
        }
        const positions = orbit.map((p, i) => [
          p[0],
          p[1] + (paused ? 0 : Math.sin(clock * 0.0018 + i) * 0.065),
          p[2],
        ]);
        const pp = positions.map(project);
        positions.forEach((p, i) => {
          let q = pp[i],
            col = palette[i];
          wire(center, q, col + (i === selected ? "c9" : "66"), i === selected ? 2 : 1);
          wire(q, pp[(i + 1) % 8], col + "44");
          let frac = paused ? 0.62 : (clock * 0.00045 + i * 0.137) % 1;
          let packet = project(p.map((v) => v * frac));
          ctx.fillStyle = col;
          ctx.beginPath();
          ctx.arc(packet.x, packet.y, i === selected ? 4 : 2.4, 0, Math.PI * 2);
          ctx.fill();
        });
        const objects = positions.map((p, i) => ({ p, i, z: project(p).z }));
        objects.push({ p: [0, 0, 0], i: -1, z: center.z });
        objects
          .sort((a, b) => a.z - b.z)
          .forEach((o) => {
            if (o.i === -1) {
              const c = light ? "#9c2140" : "#ff8b9e";
              cube([0, 0, 0], 0.63, c, true);
              cube([0, 0, 0], 0.31, light ? "#34558d" : "#a2baf3", true);
              for (let j = 0; j < 3; j++) {
                let height = -0.37 + j * 0.36;
                const outline = [
                  [-0.48, height, -0.48],
                  [0.48, height, -0.48],
                  [0.48, height, 0.48],
                  [-0.48, height, 0.48],
                ].map(project);
                path(outline, true);
                ctx.strokeStyle = c + "70";
                ctx.lineWidth = 1;
                ctx.stroke();
              }
            } else {
              cube(o.p, o.i === selected ? 0.32 : 0.26, palette[o.i]);
            }
          });
        ctx.font = "700 10px system-ui";
        ctx.fillStyle = light ? "#244364" : "#fff1f3";
        ctx.textAlign = "center";
        ctx.fillText("CORE", center.x, center.y + 4);
        pp.forEach((p, i) => {
          const im = logos[i],
            sz = W < 480 ? 17 : 23;
          if (im.complete && im.naturalWidth) {
            ctx.fillStyle = "#f1f5fa";
            ctx.beginPath();
            ctx.arc(p.x, p.y, sz * 0.7, 0, Math.PI * 2);
            ctx.fill();
            ctx.drawImage(im, p.x - sz / 2, p.y - sz / 2, sz, sz);
          }
          label(p, domains[i][0] === "Platform" ? "Platform" : domains[i][0], palette[i], i);
        });
      }
      function frame(t) {
        raf = 0;
        if (!visible || document.hidden || paused) return;
        // Scrolling takes priority over automatic 3D rotation, not user drag.
        if (root.classList.contains("perf-scrolling") && !drag) {
          last = t;
          raf = requestAnimationFrame(frame);
          return;
        }
        if (t - last >= 30) {
          const dt = Math.min(60, t - (last || t));
          clock += dt;
          if (!drag) yaw += dt * 0.00018;
          draw();
          last = t;
        }
        raf = requestAnimationFrame(frame);
      }
      wake = () => {
        draw();
        if (paused) {
          if (raf) cancelAnimationFrame(raf);
          raf = 0;
        } else if (!raf && visible && !document.hidden) {
          last = performance.now();
          raf = requestAnimationFrame(frame);
        }
      };
      function fit() {
        const r = scene.getBoundingClientRect();
        W = Math.max(1, r.width);
        H = Math.max(1, r.height);
        D = Math.min(devicePixelRatio || 1, matchMedia("(pointer: coarse)").matches ? 1.5 : 1.75);
        canvas.width = Math.round(W * D);
        canvas.height = Math.round(H * D);
        wake();
      }
      if ("ResizeObserver" in window) new ResizeObserver(fit).observe(scene);
      else addEventListener("resize", fit);
      if ("IntersectionObserver" in window)
        new IntersectionObserver(
          (es) => {
            visible = es[0].isIntersecting;
            if (!visible && raf) {
              cancelAnimationFrame(raf);
              raf = 0;
            } else if (visible) wake();
          },
          { rootMargin: "30px" },
        ).observe(scene);
      document.addEventListener("visibilitychange", () => {
        if (document.hidden && raf) {
          cancelAnimationFrame(raf);
          raf = 0;
        } else wake();
      });
      new MutationObserver(() => draw()).observe(root, {
        attributes: true,
        attributeFilter: ["data-theme"],
      });
      function zoomBy(v) {
        zoom = Math.min(1.45, Math.max(0.65, zoom + v));
        wake();
      }
      $("#nx-zoom-in").onclick = () => zoomBy(0.1);
      $("#nx-zoom-out").onclick = () => zoomBy(-0.1);
      $("#nx-reset").onclick = () => {
        yaw = 0.28;
        pitch = 0.34;
        zoom = 1;
        wake();
      };
      scene.addEventListener("pointerdown", (e) => {
        drag = { x: e.clientX, y: e.clientY };
        if (e.pointerType === "mouse") scene.setPointerCapture(e.pointerId);
      });
      scene.addEventListener("pointermove", (e) => {
        if (!drag) return;
        yaw += (e.clientX - drag.x) * 0.009;
        pitch = Math.max(-0.9, Math.min(0.9, pitch + (e.clientY - drag.y) * 0.006));
        drag = { x: e.clientX, y: e.clientY };
        draw();
      });
      ["pointerup", "pointercancel", "pointerleave", "lostpointercapture"].forEach((n) =>
        scene.addEventListener(n, () => (drag = null)),
      );
      scene.addEventListener("keydown", (e) => {
        if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "+", "-", "="].includes(e.key))
          return;
        e.preventDefault();
        if (e.key === "ArrowLeft") yaw -= 0.15;
        if (e.key === "ArrowRight") yaw += 0.15;
        if (e.key === "ArrowUp") pitch = Math.max(-0.9, pitch - 0.12);
        if (e.key === "ArrowDown") pitch = Math.min(0.9, pitch + 0.12);
        if (e.key === "-") zoomBy(-0.1);
        if (["+", "="].includes(e.key)) zoomBy(0.1);
        wake();
      });
      fit();
    }
  }
  syncMotion();
  const run = $("#nx-run");
  if (run) {
    const cancel = $("#nx-cancel"),
      log = $("#nx-log"),
      health = $("#nx-health"),
      announce = $("#nx-announcement"),
      workflow = $("#nx-workflow"),
      inspector = $(".nx-inspector");
    let timer = 0,
      step = 0,
      running = false,
      points = Array(32).fill(70);
    const names = ["PLAN", "BUILD", "CHECK", "APPLY", "VERIFY"];
    function plot() {
      const p = points.map((n, i) => `${(i * 500) / (points.length - 1)} ${n}`).join(" L");
      $("#nx-chart-line").setAttribute("d", "M" + p);
      $("#nx-chart-area").setAttribute("d", "M" + p + " V120 H0Z");
    }
    function updateStages() {
      Array.from(workflow.children).forEach((x, i) => {
        x.textContent = names[i];
        x.classList.toggle("done", i < step);
        x.classList.toggle("running", running && i === step);
      });
    }
    function reset() {
      clearTimeout(timer);
      running = false;
      step = 0;
      run.disabled = false;
      cancel.disabled = true;
      health.textContent = "Ready";
      log.textContent =
        "$ " + domains[selected][0].toLowerCase() + " workflow\nReady. No cloud account connected.";
      points = Array.from({ length: 32 }, (_, i) => 76 + Math.sin(i * 0.85 + selected) * 5);
      plot();
      updateStages();
    }
    function choose(i) {
      selected = i;
      let d = domains[i];
      $$(".nx-domain").forEach((x, j) => x.setAttribute("aria-pressed", String(i === j)));
      $("#nx-domain-index").textContent =
        d[1] + " / " + (d[0] === "Platform" ? "PLATFORM ENGINEERING" : d[0].toUpperCase());
      $("#nx-domain-title").textContent = d[2];
      $("#nx-domain-desc").textContent = d[3];
      $("#nx-domain-tools").textContent = d[6];
      $("#nx-case").href = d[5];
      reset();
      inspector.classList.remove("nx-swap");
      void inspector.offsetWidth;
      if (!paused) inspector.classList.add("nx-swap");
      wake();
      announce.textContent = d[0] + " reference workflow selected";
    }
    function tick() {
      if (!running) return;
      let d = domains[selected];
      log.textContent += "\n[PASS] " + d[7 + step];
      step++;
      points = points.slice(5);
      for (let i = 0; i < 5; i++)
        points.push(Math.max(15, 82 - step * 11 + Math.sin(i + step) * 7));
      plot();
      log.scrollTop = log.scrollHeight;
      if (step === 5) {
        running = false;
        run.disabled = false;
        cancel.disabled = false;
        health.textContent = "Verified (demo)";
        log.textContent += "\n[OK] Simulation complete. No real changes made.";
        log.scrollTop = log.scrollHeight;
        announce.textContent = d[0] + " simulation completed";
      } else {
        timer = setTimeout(tick, 600);
      }
      updateStages();
    }
    $$(".nx-domain").forEach((x) => (x.onclick = () => choose(Number(x.dataset.domain))));
    run.onclick = () => {
      reset();
      running = true;
      run.disabled = true;
      cancel.disabled = false;
      health.textContent = "Workflow running";
      log.textContent += "\n[RUN] Illustrative workflow started";
      updateStages();
      timer = setTimeout(tick, 350);
    };
    cancel.onclick = () => {
      reset();
      announce.textContent = "Workflow reset";
    };
    choose(0);
  }
})();
