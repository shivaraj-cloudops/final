/* Native motion and 3D lab. No external libraries, network or telemetry. */
(() => {
  "use strict";
  const $ = (s) => document.querySelector(s),
    $$ = (s) => Array.from(document.querySelectorAll(s)),
    reduced = matchMedia("(prefers-reduced-motion: reduce)"),
    root = document.documentElement;
  if (!reduced.matches && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("im-revealed");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12 },
    );
    $$(
      ".im-chapter-head,.im-chapter,.im-case-banner,.ed-kpis,.ed-dashboard,.ed-projects,.corp-section,.cs-card,.competency-card,#xg .px",
    ).forEach((el) => io.observe(el));
  }
  // Continuous logo ribbon: clones are hidden from assistive technology; pause restores manual scrolling.
  const ribbon = $(".im-marquee");
  if (ribbon && !reduced.matches && ribbon.children.length > 5) {
    const track = document.createElement("div");
    track.className = "im-marquee-track";
    while (ribbon.firstChild) track.append(ribbon.firstChild);
    const copy = track.cloneNode(true);
    copy.setAttribute("aria-hidden", "true");
    ribbon.append(track, copy);
    ribbon.classList.add("im-marquee-active");
    ribbon.dataset.paused = "false";
    const pause = document.createElement("button");
    pause.type = "button";
    pause.className = "im-marquee-toggle";
    pause.textContent = "Ⅱ Pause technology ribbon";
    pause.setAttribute("aria-pressed", "false");
    ribbon.after(pause);
    pause.onclick = () => {
      const on = ribbon.dataset.paused !== "true";
      ribbon.dataset.paused = String(on);
      pause.setAttribute("aria-pressed", String(on));
      pause.textContent = on ? "▶ Resume technology ribbon" : "Ⅱ Pause technology ribbon";
      copy.hidden = on;
    };
  }
  const hero = $(".im-hero");
  if (hero && !reduced.matches) {
    let scheduled = false, lastParallax = -1;
    addEventListener(
      "scroll",
      () => {
        if (!scheduled) {
          scheduled = true;
          requestAnimationFrame(() => {
            const parallax = Math.max(0, Math.min(90, scrollY * 0.13));
            if (parallax !== lastParallax) {
              hero.style.setProperty("--im-parallax", parallax + "px");
              lastParallax = parallax;
            }
            scheduled = false;
          });
        }
      },
      { passive: true },
    );
  }
  // Native cross-document transitions where supported; ordinary links everywhere else.
  if (!reduced.matches && matchMedia("(pointer:fine)").matches) {
    $$(".im-primary,.im-secondary").forEach((el) => {
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        el.style.setProperty("--im-x", (e.clientX - r.left - r.width / 2) * 0.1 + "px");
        el.style.setProperty("--im-y", (e.clientY - r.top - r.height / 2) * 0.18 + "px");
        el.classList.add("im-magnetic");
      });
      el.addEventListener("pointerleave", () => el.classList.remove("im-magnetic"));
    });
  }
  const stage = $("#im-stage");
  if (stage) {
    const cv = $("#im-gl"),
      label = $("#im-labels"),
      ctx = label.getContext("2d");
    let gl = null,
      program,
      buffer,
      loc,
      sizeLoc,
      colorLoc,
      webgl = false;
    try {
      gl = cv.getContext("webgl", { alpha: true, antialias: true, powerPreference: "low-power" });
      if (gl) {
        const compile = (type, src) => {
          const sh = gl.createShader(type);
          gl.shaderSource(sh, src);
          gl.compileShader(sh);
          if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) throw Error("shader");
          return sh;
        };
        program = gl.createProgram();
        gl.attachShader(
          program,
          compile(
            gl.VERTEX_SHADER,
            "attribute vec2 pos;uniform float pointSize;void main(){gl_Position=vec4(pos,0.0,1.0);gl_PointSize=pointSize;}",
          ),
        );
        gl.attachShader(
          program,
          compile(
            gl.FRAGMENT_SHADER,
            "precision mediump float;uniform vec4 col;uniform float roundPoint;void main(){float d=length(gl_PointCoord-vec2(.5));float a=mix(1.0,1.0-smoothstep(.13,.5,d),roundPoint);gl_FragColor=vec4(col.rgb,col.a*a);}",
          ),
        );
        gl.linkProgram(program);
        if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw Error("link");
        gl.useProgram(program);
        buffer = gl.createBuffer();
        loc = gl.getAttribLocation(program, "pos");
        sizeLoc = gl.getUniformLocation(program, "pointSize");
        colorLoc = gl.getUniformLocation(program, "col");
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
        webgl = true;
      }
    } catch (e) {
      webgl = false;
    }
    const cloud = [
        ["GitHub", -1.45, 0.75, 0.1],
        ["Jenkins", -0.7, 0.95, -0.4],
        ["Trivy", 0.05, 0.65, 0.65],
        ["Argo CD", 0.8, 0.85, -0.25],
        ["AWS EKS", 1.25, -0.1, 0.1],
        ["Terraform", -0.8, -0.55, -0.6],
        ["Prometheus", 0.2, -0.85, 0.4],
        ["Grafana", 1.1, -0.85, -0.4],
        ["Docker", -0.45, 0.12, 0.25],
        ["Helm", 0.55, 0.05, -0.35],
      ],
      cloudEdges = [
        [0, 1],
        [1, 8],
        [8, 2],
        [2, 3],
        [3, 4],
        [5, 4],
        [4, 6],
        [6, 7],
        [9, 4],
        [8, 9],
      ];
    const tools = [
      "AWS",
      "Terraform",
      "Kubernetes",
      "Docker",
      "Jenkins",
      "Argo CD",
      "Helm",
      "GitHub Actions",
      "Prometheus",
      "Grafana",
      "OpenTelemetry",
      "Trivy",
      "Python",
      "Ansible",
      "Linux",
      "SonarQube",
    ];
    const constellation = tools.map((name, i) => {
        const y = 1 - (i / (tools.length - 1)) * 2,
          r = Math.sqrt(1 - y * y),
          a = i * 2.39996;
        return [name, 1.48 * r * Math.cos(a), 1.2 * y, 1.48 * r * Math.sin(a)];
      }),
      starEdges = tools.map((_, i) => [i, (i + 5) % tools.length]);
    const logoMap = {
      GitHub: "github",
      Jenkins: "jenkins",
      Trivy: "trivy",
      "Argo CD": "argo",
      "AWS EKS": "eks",
      Terraform: "terraform",
      Prometheus: "prometheus",
      Grafana: "grafana",
      Docker: "docker",
      Helm: "helm",
      AWS: "aws",
      Kubernetes: "kubernetes",
      "GitHub Actions": "github-actions",
      OpenTelemetry: "opentelemetry",
      Python: "python",
      Ansible: "ansible",
      Linux: "linux",
      SonarQube: "sonarqube",
    };
    const logos = {};
    Object.entries(logoMap).forEach(([name, key]) => {
      const im = new Image();
      im.src = "/assets/tech/" + key + ".svg";
      logos[name] = im;
    });
    let mode = false,
      yaw = -0.3,
      pitch = 0.15,
      zoom = 1,
      drag = null,
      visible = true,
      raf = 0,
      last = 0,
      w = 0,
      h = 0,
      dpr = 1,
      scroll = 0;
    const modeBtn = $("#im-mode");
    const fit = () => {
      const r = stage.getBoundingClientRect();
      w = Math.max(1, r.width);
      h = Math.max(1, r.height);
      dpr = Math.min(devicePixelRatio || 1, matchMedia("(pointer: coarse)").matches ? 1.5 : 1.75);
      for (const c of [cv, label]) {
        c.width = Math.round(w * dpr);
        c.height = Math.round(h * dpr);
      }
      if (webgl) gl.viewport(0, 0, cv.width, cv.height);
      draw(performance.now());
    };
    function project(n) {
      const ca = Math.cos(yaw),
        sa = Math.sin(yaw),
        cb = Math.cos(pitch),
        sb = Math.sin(pitch),
        x = n[1] * ca + n[3] * sa,
        z = -n[1] * sa + n[3] * ca,
        y = n[2] * cb - z * sb,
        zz = n[2] * sb + z * cb,
        scale = (Math.min(w / 3.9, h / 2.95) * zoom * 4.7) / (4.7 - zz);
      return { x: w / 2 + x * scale, y: h * 0.46 - y * scale, z: zz, n: n[0], s: scale };
    }
    function glDraw(points, kind, c, pointSize, round) {
      if (!points.length) return;
      const data = new Float32Array(points.flatMap((p) => [(p.x / w) * 2 - 1, 1 - (p.y / h) * 2]));
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(gl.ARRAY_BUFFER, data, gl.DYNAMIC_DRAW);
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
      gl.uniform4fv(colorLoc, c);
      gl.uniform1f(sizeLoc, pointSize * dpr);
      gl.uniform1f(gl.getUniformLocation(program, "roundPoint"), round);
      gl.drawArrays(kind, 0, points.length);
    }
    function draw(t) {
      if (!w || !h || !ctx) return;
      const nodes = (mode ? constellation : cloud).map(project),
        edges = mode ? starEdges : cloudEdges,
        lines = edges.flatMap(([i, j]) => [nodes[i], nodes[j]]),
        packets = edges.map(([i, j], k) => {
          const p = nodes[i],
            q = nodes[j],
            f = reduced.matches ? 0.5 : (t * 0.00022 + k * 0.21) % 1;
          return { x: p.x + (q.x - p.x) * f, y: p.y + (q.y - p.y) * f };
        });
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      if (webgl) {
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        glDraw(lines, gl.LINES, [0.59, 0.71, 0.91, 0.45], 1, 0);
        glDraw(nodes, gl.POINTS, [0.89, 0.36, 0.49, 0.35], 39, 1);
        glDraw(packets, gl.POINTS, [1, 0.67, 0.73, 0.95], 8, 1);
      } else {
        ctx.strokeStyle = "#9baece66";
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (const [i, j] of edges) {
          ctx.moveTo(nodes[i].x, nodes[i].y);
          ctx.lineTo(nodes[j].x, nodes[j].y);
        }
        ctx.stroke();
        ctx.fillStyle = "#d5e1f5";
        for (const p of packets) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      const compact = w < 430;
      nodes
        .sort((a, b) => a.z - b.z)
        .forEach((p) => {
          const r = compact ? 11 : 15;
          ctx.fillStyle = "#edf0f5";
          ctx.strokeStyle = "#bdcde8";
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          const im = logos[p.n];
          if (im && im.complete && im.naturalWidth) {
            const d = r * 1.25;
            ctx.drawImage(im, p.x - d / 2, p.y - d / 2, d, d);
          } else {
            ctx.fillStyle = "#c8d5eb";
            ctx.beginPath();
            ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
            ctx.fill();
          }
          if (!mode || !compact) {
            ctx.font = `600 ${compact ? 9 : 10}px system-ui`;
            ctx.textAlign = "center";
            ctx.lineJoin = "round";
            ctx.strokeStyle = "#0e141d";
            ctx.lineWidth = 3;
            ctx.strokeText(p.n, p.x, p.y + r + 12);
            ctx.fillStyle = "#dfe6f3";
            ctx.fillText(p.n, p.x, p.y + r + 12);
          }
        });
    }
    function animate(t) {
      raf = 0;
      if (!visible || document.hidden) return;
      if (root.classList.contains("perf-scrolling") && !drag && !reduced.matches) {
        last = t;
        raf = requestAnimationFrame(animate);
        return;
      }
      if (t - last > 30) {
        if (!reduced.matches && !drag) yaw += 0.0028;
        draw(t);
        last = t;
      }
      if (!reduced.matches) raf = requestAnimationFrame(animate);
    }
    function wake() {
      draw(performance.now());
      if (!raf && !reduced.matches && visible && !document.hidden)
        raf = requestAnimationFrame(animate);
    }
    function changeZoom(d) {
      zoom = Math.max(0.65, Math.min(1.65, zoom + d));
      wake();
    }
    modeBtn.addEventListener("click", () => {
      mode = !mode;
      modeBtn.setAttribute("aria-pressed", String(mode));
      modeBtn.textContent = mode ? "Cloud architecture" : "Technology constellation";
      yaw = -0.3;
      pitch = 0.15;
      zoom = 1;
      wake();
    });
    $("#im-minus").onclick = () => changeZoom(-0.15);
    $("#im-plus").onclick = () => changeZoom(0.15);
    $("#im-reset").onclick = () => {
      yaw = -0.3;
      pitch = 0.15;
      zoom = 1;
      wake();
    };
    stage.tabIndex = 0;
    stage.setAttribute(
      "aria-label",
      "3D reference model. Arrow keys rotate, plus and minus zoom. Use controls to change the scene.",
    );
    stage.addEventListener("keydown", (e) => {
      if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "+", "-", "="].includes(e.key))
        return;
      e.preventDefault();
      if (e.key === "ArrowLeft") yaw -= 0.15;
      if (e.key === "ArrowRight") yaw += 0.15;
      if (e.key === "ArrowUp") pitch -= 0.12;
      if (e.key === "ArrowDown") pitch += 0.12;
      if (["+", "="].includes(e.key)) changeZoom(0.15);
      if (e.key === "-") changeZoom(-0.15);
      wake();
    });
    stage.addEventListener("pointerdown", (e) => {
      drag = { x: e.clientX, y: e.clientY };
      stage.setPointerCapture(e.pointerId);
    });
    stage.addEventListener("pointermove", (e) => {
      if (!drag) return;
      yaw += (e.clientX - drag.x) * 0.009;
      pitch = Math.max(-1.2, Math.min(1.2, pitch + (e.clientY - drag.y) * 0.009));
      drag = { x: e.clientX, y: e.clientY };
      wake();
    });
    ["pointerup", "pointercancel", "lostpointercapture"].forEach((n) =>
      stage.addEventListener(n, () => (drag = null)),
    );
    cv.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
      webgl = false;
      $("#im-render").textContent = "Canvas fallback · reference model";
      wake();
    });
    $("#im-render").textContent = (webgl ? "WebGL" : "Canvas fallback") + " · illustrative model";
    if ("ResizeObserver" in window) new ResizeObserver(fit).observe(stage);
    else addEventListener("resize", fit);
    if ("IntersectionObserver" in window)
      new IntersectionObserver(
        (es) => {
          visible = es[0].isIntersecting;
          if (visible) wake();
          else if (raf) {
            cancelAnimationFrame(raf);
            raf = 0;
          }
        },
        { rootMargin: "50px" },
      ).observe(stage);
    document.addEventListener("visibilitychange", () => {
      if (document.hidden && raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      } else wake();
    });
    reduced.addEventListener?.("change", () => {
      if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
      wake();
    });
    fit();
    wake();
  }
  // Local simulation lab. Every output is illustrative and explicitly labelled.
  const run = $("#im-run");
  if (run) {
    const output = $("#im-output"),
      state = $("#im-state"),
      stages = $$("#im-pipeline span"),
      buttons = $$("[data-scenario]");
    const scenarios = {
      deploy: {
        labels: ["BUILD", "SCAN", "RELEASE", "VERIFY"],
        steps: [
          "$ git push origin main\n[CI] Jenkins pipeline triggered. Building Docker image…",
          "$ trivy image demo:latest\n[SEC] Illustrative security gate passed.",
          "$ argocd app sync demo\n[CD] GitOps desired state reconciled.",
          "$ kubectl rollout status deployment/demo\n[OK] Simulated rollout verified.",
        ],
      },
      scale: {
        labels: ["METRICS", "HPA", "CAPACITY", "VERIFY"],
        steps: [
          "$ kubectl top pods\n[METRICS] Simulated CPU demand above target.",
          "$ kubectl get hpa\n[HPA] Desired replicas increased from 2 to 4 (example).",
          "$ kubectl get pods -w\n[SCHEDULER] New demo pods become ready.",
          "$ kubectl get hpa\n[OK] Example load distributed across replicas.",
        ],
      },
      incident: {
        labels: ["ALERT", "DIAGNOSE", "RECOVER", "VERIFY"],
        steps: [
          "[ALERT] Simulated application error rate increased.",
          "$ kubectl describe pod demo\n[DIAGNOSIS] Example readiness probe failure.",
          "$ kubectl rollout undo deployment/demo\n[RECOVERY] Previous demo revision restored.",
          "$ kubectl rollout status deployment/demo\n[OK] Illustrative service recovery confirmed.",
        ],
      },
    };
    let selected = "deploy",
      timer = 0,
      step = 0;
    function reset() {
      clearTimeout(timer);
      run.disabled = false;
      state.textContent = "READY";
      output.textContent =
        "$ select a scenario, then run simulation\nReady. No real infrastructure is connected.";
      stages.forEach((x, i) => {
        x.className = "";
        x.textContent = scenarios[selected].labels[i];
      });
    }
    buttons.forEach(
      (b) =>
        (b.onclick = () => {
          selected = b.dataset.scenario;
          buttons.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
          reset();
        }),
    );
    function advance() {
      if (step > 0) {
        stages[step - 1].className = "done";
      }
      if (step === 4) {
        state.textContent = "COMPLETE · SIMULATED";
        run.disabled = false;
        return;
      }
      stages[step].className = selected === "incident" && step === 0 ? "fault" : "active";
      output.textContent += (step ? "\n\n" : "") + scenarios[selected].steps[step];
      output.scrollTop = output.scrollHeight;
      step++;
      timer = setTimeout(advance, reduced.matches ? 100 : 850);
    }
    run.onclick = () => {
      reset();
      run.disabled = true;
      state.textContent = "RUNNING · SIMULATED";
      output.textContent = "";
      step = 0;
      advance();
    };
  }
  // Optional original ambient tone; opt-in only and no recording or network.
  const sound = document.createElement("button");
  sound.type = "button";
  sound.className = "im-sound";
  sound.setAttribute("aria-pressed", "false");
  sound.setAttribute("aria-label", "Enable ambient sound");
  sound.textContent = "♪ Sound off";
  const scene = $(".im-scene-foot");
  if (scene && (window.AudioContext || window.webkitAudioContext)) {
    scene.append(sound);
    let ac = null,
      gain = null,
      osc = [];
    sound.onclick = async () => {
      if (ac) {
        const old = ac;
        ac = null;
        try {
          await old.close();
        } catch (e) {}
        osc = [];
        sound.textContent = "♪ Sound off";
        sound.setAttribute("aria-pressed", "false");
        sound.setAttribute("aria-label", "Enable ambient sound");
        return;
      }
      try {
        ac = new (window.AudioContext || window.webkitAudioContext)();
        await ac.resume();
        gain = ac.createGain();
        gain.gain.value = 0.018;
        gain.connect(ac.destination);
        [110, 164.81, 220].forEach((f, i) => {
          const o = ac.createOscillator(),
            g = ac.createGain();
          o.type = "sine";
          o.frequency.value = f;
          g.gain.value = 0.34 / (i + 1);
          o.connect(g);
          g.connect(gain);
          o.start();
          osc.push(o);
        });
        sound.textContent = "♪ Sound on";
        sound.setAttribute("aria-pressed", "true");
        sound.setAttribute("aria-label", "Disable ambient sound");
      } catch (e) {
        ac = null;
        sound.textContent = "Sound unavailable";
      }
    };
    addEventListener("pagehide", () => {
      if (ac) ac.close().catch(() => {});
    });
  }
})();
