(function () {
  var $ = function (s) {
      return document.querySelector(s);
    },
    RM = matchMedia("(prefers-reduced-motion:reduce)").matches;

  // Keep project menu labels aligned on historical case-study/reference pages.
  var projectLabels = {
    "Enterprise DevSecOps and GitOps Infrastructure on AWS EKS": "Enterprise AWS EKS Infrastructure & GitOps Platform",
    "High-Availability Microservices and Containerized AI Model Pipeline": "Secure CI/CD & High-Availability Microservices Platform"
  };
  document.querySelectorAll('a[href="/projects/aws-eks-devsecops-gitops/"], a[href="/projects/ai-inference-pipeline/"]').forEach(function (link) {
    var walker = document.createTreeWalker(link, NodeFilter.SHOW_TEXT);
    var node;
    while ((node = walker.nextNode())) {
      var oldLabel = node.nodeValue.trim();
      if (projectLabels[oldLabel]) node.nodeValue = node.nodeValue.replace(oldLabel, projectLabels[oldLabel]);
    }
  });

  var techLogos = {
      "amazon web services (aws)": "aws",
      aws: "aws",
      "amazon web services": "aws",
      "aws cloudformation": "aws",
      cloudformation: "aws",
      "aws codepipeline": "aws",
      cloudfront: "aws",
      cloudtrail: "aws",
      "aws cost explorer": "aws",
      "amazon ecr": "aws",
      ecr: "aws",
      "amazon q developer": "aws",
      "aws accounts": "aws",
      "aws resources": "aws",
      "aws infrastructure": "aws",
      ec2: "ec2",
      "amazon ec2": "ec2",
      "ec2 spot instances": "ec2",
      "ec2 spot": "ec2",
      "spot instances": "ec2",
      s3: "s3",
      "amazon s3": "s3",
      iam: "iam",
      "iam governance": "iam",
      rds: "rds",
      "amazon rds": "rds",
      eks: "eks",
      "amazon eks": "eks",
      "eks cluster": "eks",
      ecs: "ecs",
      "amazon ecs": "ecs",
      "route 53": "route53",
      "amazon route 53": "route53",
      cloudwatch: "cloudwatch",
      "amazon cloudwatch": "cloudwatch",
      terraform: "terraform",
      "open tofu": "opentofu",
      opentofu: "opentofu",
      ansible: "ansible",
      docker: "docker",
      kubernetes: "kubernetes",
      k8s: "kubernetes",
      helm: "helm",
      "helm charts": "helm",
      "nginx ingress": "nginx",
      nginx: "nginx",
      jenkins: "jenkins",
      "jenkins multibranch": "jenkins",
      "jenkins multibranch pipelines": "jenkins",
      "argo cd": "argo",
      argocd: "argo",
      "github actions": "github-actions",
      maven: "maven",
      "apache maven": "maven",
      npm: "npm",
      prometheus: "prometheus",
      grafana: "grafana",
      opentelemetry: "opentelemetry",
      "elk stack": "elastic",
      "hashicorp vault": "vault",
      vault: "vault",
      trivy: "trivy",
      sonarqube: "sonarqube",
      python: "python",
      bash: "bash",
      yaml: "yaml",
      "github copilot": "copilot",
      github: "github",
      "github webhooks": "github",
      "github webhook": "github",
      linux: "linux",
      "linux (amazon linux, ubuntu)": "linux",
      "linux system administration": "linux",
      linkedin: "linkedin",
      instagram: "instagram",
      vpc: "network",
      "network acls": "network",
      "static application security testing (sast)": "security",
      sast: "security",
      "security groups": "security",
      karpenter: "scaling",
      "karpenter autoscaling": "scaling",
      hpa: "scaling",
      "kubernetes hpa": "scaling",
      "horizontal pod autoscaler": "scaling",
      kubecost: "cost",
      finops: "cost",
      "resource tagging": "cost",
      "resource lifecycle rules": "cost",
      k8sgpt: "ai",
      "sli/slo monitoring": "ops",
      nexus: "registry",
    },
    techSources = {
      aws: "/assets/tech/aws.svg",
      ec2: "/assets/tech/ec2.svg",
      s3: "/assets/tech/s3.svg",
      iam: "/assets/tech/iam.svg",
      rds: "/assets/tech/rds.svg",
      eks: "/assets/tech/eks.svg",
      ecs: "/assets/tech/ecs.svg",
      route53: "/assets/tech/route53.svg",
      cloudwatch: "/assets/tech/cloudwatch.svg",
      terraform: "/assets/tech/terraform.svg",
      opentofu: "/assets/tech/opentofu.svg",
      ansible: "/assets/tech/ansible.svg",
      docker: "/assets/tech/docker.svg",
      kubernetes: "/assets/tech/kubernetes.svg",
      helm: "/assets/tech/helm.svg",
      nginx: "/assets/tech/nginx.svg",
      jenkins: "/assets/tech/jenkins.svg",
      argo: "/assets/tech/argo.svg",
      "github-actions": "/assets/tech/github-actions.svg",
      maven: "/assets/tech/maven.svg",
      npm: "/assets/tech/npm.svg",
      prometheus: "/assets/tech/prometheus.svg",
      grafana: "/assets/tech/grafana.svg",
      opentelemetry: "/assets/tech/opentelemetry.svg",
      elastic: "/assets/tech/elastic.svg",
      vault: "/assets/tech/vault.svg",
      trivy: "/assets/tech/trivy.svg",
      sonarqube: "/assets/tech/sonarqube.svg",
      python: "/assets/tech/python.svg",
      bash: "/assets/tech/bash.svg",
      yaml: "/assets/tech/yaml.svg",
      copilot: "/assets/tech/copilot.svg",
      github: "/assets/tech/github.svg",
      linux: "/assets/tech/linux.svg",
      instagram: "/assets/tech/instagram.svg",
      linkedin: "/assets/tech/linkedin.svg",
      cloud: "/assets/tech/cloud.svg",
      security: "/assets/tech/security.svg",
      scaling: "/assets/tech/scaling.svg",
      cost: "/assets/tech/cost.svg",
      ai: "/assets/tech/ai.svg",
      ops: "/assets/tech/ops.svg",
      network: "/assets/tech/network.svg",
      registry: "/assets/tech/registry.svg",
    };
  function technologyMark(label) {
    var k = techLogos[String(label).toLowerCase()];
    if (!k) return "";
    return (
      '<span class="tech-mark" aria-hidden="true"><img alt="" width="24" height="24" decoding="async" src="' +
      techSources[k] +
      '"></span>'
    );
  }
  var S = { click() {}, tick() {} };
  /* ===== IST Live Clock & Scroll Progress ===== */
  function clk() {
    $("#clk").textContent =
      "IST " + new Date().toLocaleTimeString("en-GB", { timeZone: "Asia/Kolkata" });
  }
  clk();
  setInterval(clk, 1000);
  // Keep scroll progress on a compositor-friendly transform, once per frame.
  var progress = $("#prog");
  if (progress) {
    var progressQueued = false, lastProgress = -1;
    progress.style.width = "100%";
    progress.style.transformOrigin = "left center";
    function updateProgress() {
      progressQueued = false;
      var h = document.documentElement,
        d = h.scrollHeight - h.clientHeight,
        fraction = d > 0 ? Math.max(0, Math.min(1, h.scrollTop / d)) : 0;
      if (fraction !== lastProgress) {
        progress.style.transform = "scaleX(" + fraction + ")";
        lastProgress = fraction;
      }
    }
    function queueProgress() {
      if (!progressQueued) {
        progressQueued = true;
        requestAnimationFrame(updateProgress);
      }
    }
    updateProgress();
    addEventListener("scroll", queueProgress, { passive: true });
    addEventListener("resize", queueProgress, { passive: true });
    if ("ResizeObserver" in window) new ResizeObserver(queueProgress).observe(document.body);
  }

  /* ===== Counters & 3D Card Tilt ===== */
  var io =
    typeof IntersectionObserver === "function"
      ? new IntersectionObserver(
          function (es) {
            es.forEach(function (e) {
              if (!e.isIntersecting) return;
              io.unobserve(e.target);
              var t = e.target,
                to = +t.dataset.to,
                p = t.dataset.p || "",
                s = t.dataset.s || "",
                n = 0;
              if (RM) {
                t.textContent = p + to + s;
                return;
              }
              var v = setInterval(function () {
                n += Math.max(1, Math.round(to / 22));
                if (n >= to) {
                  n = to;
                  clearInterval(v);
                }
                t.textContent = p + n + s;
              }, 38);
            });
          },
          { threshold: 0.5 },
        )
      : null;
  document.querySelectorAll("[data-to]").forEach(function (b) {
    if (io) io.observe(b);
    else b.textContent = (b.dataset.p || "") + b.dataset.to + (b.dataset.s || "");
  });

  function bindTilt() {
    document.querySelectorAll(".k").forEach(function (t) {
      t.addEventListener("pointermove", function (e) {
        if (RM || e.pointerType !== "mouse") return;
        var r = t.getBoundingClientRect();
        t.style.setProperty("--ry", ((e.clientX - r.left) / r.width - 0.5) * 9 + "deg");
        t.style.setProperty("--rx", -((e.clientY - r.top) / r.height - 0.5) * 9 + "deg");
      });
      t.addEventListener("pointerleave", function () {
        t.style.setProperty("--rx", "0deg");
        t.style.setProperty("--ry", "0deg");
      });
    });
  }

  var ARCHS = [
    {
      name: "01. Infrastructure as Code",
      summary:
        "Illustrative multi-account AWS provisioning flow based on the experience section; account structure is not disclosed.",
      nodes: [
        {
          id: "tf",
          title: "Terraform",
          sub: "Modular IaC",
          x: 45,
          y: 75,
          role: "Defines repeatable infrastructure resources.",
          check: "terraform plan",
          risk: "Configuration validation failure.",
          failNode: true,
        },
        {
          id: "cf",
          title: "CloudFormation",
          sub: "AWS templates",
          x: 45,
          y: 195,
          role: "Defines AWS infrastructure using templates.",
          check: "aws cloudformation list-stacks",
          risk: "Stack deployment failure.",
          failNode: false,
        },
        {
          id: "aws",
          title: "AWS",
          sub: "Cloud resources",
          x: 350,
          y: 135,
          role: "Target infrastructure for provisioning.",
          check: "aws sts get-caller-identity",
          risk: "Access or permissions issue.",
          failNode: false,
        },
      ],
      edges: [
        ["tf", "aws"],
        ["cf", "aws"],
      ],
    },
    {
      name: "02. DevSecOps & GitOps",
      summary:
        "Conceptual view of secure CI/CD and GitOps across the two featured résumé projects. The sequence is illustrative, not a production topology.",
      nodes: [
        {
          id: "jk",
          title: "Jenkins",
          sub: "CI pipeline",
          x: 35,
          y: 120,
          role: "Automates CI tasks.",
          check: "jenkins --version",
          risk: "Build failure.",
          failNode: false,
        },
        {
          id: "sq",
          title: "SonarQube",
          sub: "Code quality",
          x: 220,
          y: 45,
          role: "Static analysis and quality checks.",
          check: "sonar-scanner --version",
          risk: "Quality gate failure.",
          failNode: true,
        },
        {
          id: "tv",
          title: "Trivy",
          sub: "Image scanning",
          x: 220,
          y: 195,
          role: "Scans container images for vulnerabilities.",
          check: "trivy --version",
          risk: "Vulnerability findings.",
          failNode: false,
        },
        {
          id: "argo",
          title: "Argo CD",
          sub: "GitOps delivery",
          x: 450,
          y: 120,
          role: "Reconciles application desired state.",
          check: "argocd app list",
          risk: "Application sync issue.",
          failNode: false,
        },
        {
          id: "eks",
          title: "Amazon EKS",
          sub: "Kubernetes",
          x: 700,
          y: 120,
          role: "Runs containerized workloads.",
          check: "kubectl get pods -A",
          risk: "Workload readiness issue.",
          failNode: false,
        },
      ],
      edges: [
        ["jk", "sq"],
        ["jk", "tv"],
        ["sq", "argo"],
        ["tv", "argo"],
        ["argo", "eks"],
      ],
    },
    {
      name: "03. Observability",
      summary:
        "Illustrative monitoring view using résumé-listed technologies; no real alert history or telemetry is represented.",
      nodes: [
        {
          id: "app",
          title: "Microservices",
          sub: "Workloads",
          x: 35,
          y: 120,
          role: "Workloads produce operational signals.",
          check: "kubectl get pods -A",
          risk: "Workload unavailable.",
          failNode: false,
        },
        {
          id: "pm",
          title: "Prometheus",
          sub: "Metrics",
          x: 250,
          y: 35,
          role: "Collects metrics.",
          check: "kubectl get pods -A",
          risk: "Metrics collection issue.",
          failNode: true,
        },
        {
          id: "otel",
          title: "OpenTelemetry",
          sub: "Telemetry",
          x: 250,
          y: 120,
          role: "Collects and exports telemetry.",
          check: "kubectl get pods -A",
          risk: "Telemetry export issue.",
          failNode: false,
        },
        {
          id: "cw",
          title: "CloudWatch",
          sub: "AWS monitoring",
          x: 250,
          y: 205,
          role: "Provides AWS monitoring.",
          check: "aws cloudwatch describe-alarms",
          risk: "Missing or misconfigured alarm.",
          failNode: false,
        },
        {
          id: "gf",
          title: "Grafana",
          sub: "Dashboards",
          x: 600,
          y: 120,
          role: "Visualizes monitoring data.",
          check: "kubectl get services -A",
          risk: "Data source unavailable.",
          failNode: false,
        },
      ],
      edges: [
        ["app", "pm"],
        ["app", "otel"],
        ["app", "cw"],
        ["pm", "gf"],
        ["otel", "gf"],
        ["cw", "gf"],
      ],
    },
    {
      name: "04. Compute optimization",
      summary:
        "Conceptual relationship between Kubecost, Karpenter and EC2 Spot; the 22% reduction is a résumé-reported overall result.",
      nodes: [
        {
          id: "kc",
          title: "Kubecost",
          sub: "Cost tracking",
          x: 45,
          y: 120,
          role: "Tracks resource utilization and cost.",
          check: "kubectl get pods -A",
          risk: "Cost data unavailable.",
          failNode: false,
        },
        {
          id: "kp",
          title: "Karpenter",
          sub: "Autoscaling",
          x: 350,
          y: 120,
          role: "Adjusts Kubernetes compute capacity.",
          check: "kubectl get nodes",
          risk: "Capacity scheduling issue.",
          failNode: true,
        },
        {
          id: "sp",
          title: "EC2 Spot",
          sub: "Compute",
          x: 660,
          y: 120,
          role: "Provides spare EC2 capacity.",
          check: "aws ec2 describe-spot-instance-requests",
          risk: "Spot capacity interruption.",
          failNode: false,
        },
      ],
      edges: [
        ["kc", "kp"],
        ["kp", "sp"],
      ],
    },
    {
      name: "05. AI inference pipeline",
      summary:
        "Illustrative view of the second worked project. No actual replica counts, throughput or availability guarantees are shown.",
      nodes: [
        {
          id: "gh",
          title: "GitHub",
          sub: "Webhook",
          x: 35,
          y: 120,
          role: "Triggers automated CI/CD.",
          check: "git log -3 --oneline",
          risk: "Webhook delivery issue.",
          failNode: false,
        },
        {
          id: "ci",
          title: "Jenkins",
          sub: "Docker build",
          x: 205,
          y: 120,
          role: "Builds and tests containers.",
          check: "docker images",
          risk: "Build failure.",
          failNode: false,
        },
        {
          id: "ecr",
          title: "Amazon ECR",
          sub: "Registry",
          x: 385,
          y: 120,
          role: "Stores container images.",
          check: "aws ecr describe-repositories",
          risk: "Image access issue.",
          failNode: false,
        },
        {
          id: "inf",
          title: "Inference pods",
          sub: "Kubernetes",
          x: 720,
          y: 120,
          role: "Runs containerized inference workloads.",
          check: "kubectl get pods -A",
          risk: "Pod readiness issue.",
          failNode: false,
        },
        {
          id: "hpa",
          title: "Kubernetes HPA",
          sub: "Autoscaling",
          x: 550,
          y: 220,
          role: "Adjusts replicas in response to configured metrics.",
          check: "kubectl get hpa -A",
          risk: "Metrics unavailable.",
          failNode: true,
        },
      ],
      edges: [
        ["gh", "ci"],
        ["ci", "ecr"],
        ["ecr", "inf"],
        ["hpa", "inf"],
      ],
    },
  ];
  var curArch = 0,
    curNode = 0,
    simFail = false,
    isoMode = false;
  function renderArch() {
    var a = ARCHS[curArch];
    $("#arch-tabs").innerHTML = ARCHS.map(function (x, i) {
      return (
        '<button class="arch-tab ' +
        (i === curArch ? "on" : "") +
        '" type="button" aria-pressed="' +
        (i === curArch) +
        '" data-ai="' +
        i +
        '">' +
        x.name +
        "</button>"
      );
    }).join("");

    $("#arch-meta").textContent =
      a.nodes.length +
      " COMPONENTS · " +
      a.edges.length +
      " FLOWS" +
      (simFail ? " · [FAULT INJECTED]" : " · [SIMULATED NORMAL]");
    $("#arch-sim-btn").textContent = simFail ? "✓ Reset simulation" : "⚡ Simulate Failure Mode";
    $("#arch-tilt-btn").textContent = "3D Isometric: " + (isoMode ? "On" : "Off");
    $("#arch-tilt-btn").setAttribute("aria-pressed", String(isoMode));
    $("#arch-sim-btn").setAttribute("aria-pressed", String(simFail));
    $("#arch-svg").classList.toggle("iso", isoMode);
    $("#arch-svg").style.transform = "none";

    var map = {};
    a.nodes.forEach(function (n, idx) {
      map[n.id] = { n: n, idx: idx };
    });
    var nodeWidth = 150,
      nodeHeight = 68,
      depth = isoMode ? 8 : 0;
    var minX =
        Math.min.apply(
          null,
          a.nodes.map((n) => n.x),
        ) - 22,
      maxX =
        Math.max.apply(
          null,
          a.nodes.map((n) => n.x),
        ) +
        nodeWidth +
        depth +
        22;
    var minY =
        Math.min.apply(
          null,
          a.nodes.map((n) => n.y),
        ) - 22,
      maxY =
        Math.max.apply(
          null,
          a.nodes.map((n) => n.y),
        ) +
        nodeHeight +
        22;
    var diagramWidth = maxX - minX,
      diagramHeight = maxY - minY;
    var canvas = $("#arch-svg");
    canvas.setAttribute("viewBox", [minX, minY, diagramWidth, diagramHeight].join(" "));
    canvas.style.setProperty("--diagram-width", diagramWidth + "px");
    var svg =
      '<defs><marker id="v7-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L10 5L0 10Z" fill="#d5e1f4"/></marker><marker id="v7-arr-fault" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L10 5L0 10Z" fill="#f3b0be"/></marker></defs>';

    a.edges.forEach(function (e) {
      var s = map[e[0]].n,
        d = map[e[1]].n;
      var x1 = s.x + nodeWidth + depth + 2,
        y1 = s.y + nodeHeight / 2,
        x2 = d.x - 3,
        y2 = d.y + nodeHeight / 2;
      var mx = (x1 + x2) / 2;
      var path =
        "M " + x1 + " " + y1 + " C " + mx + " " + y1 + ", " + mx + " " + y2 + ", " + x2 + " " + y2;
      var isBadEdge = simFail && (s.failNode || d.failNode);
      svg +=
        '<path class="arch-wire ' +
        (isBadEdge ? "fail" : "") +
        '" d="' +
        path +
        '" marker-end="url(#v7-arr' +
        (isBadEdge ? "-fault" : "") +
        ')"/>';
      svg += '<path class="arch-pulse ' + (isBadEdge ? "fail" : "") + '" d="' + path + '"/>';
    });

    a.nodes.forEach(function (n, idx) {
      var on = idx === curNode ? "on" : "";
      var fl = simFail && n.failNode ? "fail" : "";
      svg +=
        '<g class="arch-node ' +
        on +
        " " +
        fl +
        '" data-ni="' +
        idx +
        '" tabindex="0" role="button" aria-pressed="' +
        (idx === curNode) +
        '" aria-label="' +
        n.title +
        (fl ? " — simulated fault" : " — inspect component") +
        '" transform="translate(' +
        n.x +
        "," +
        n.y +
        ')">' +
        (isoMode
          ? '<path class="arch-top" d="M 0 0 L 8 -8 L 158 -8 L 150 0 Z"/><path class="arch-side" d="M 150 0 L 158 -8 L 158 60 L 150 68 Z"/>'
          : "") +
        '<rect width="150" height="68" rx="7"></rect>' +
        '<text x="75" y="27" text-anchor="middle" font-weight="700">' +
        n.title +
        "</text>" +
        '<text class="subt" x="75" y="47" text-anchor="middle">' +
        (fl ? "⚠ FAULT ACTIVE" : n.sub) +
        "</text>" +
        "</g>";
    });
    $("#arch-svg").innerHTML = svg;
    $("#arch-components").innerHTML = a.nodes
      .map(function (n, i) {
        return (
          '<button type="button" data-component="' +
          i +
          '" aria-pressed="' +
          (i === curNode) +
          '" class="arch-component ' +
          (simFail && n.failNode ? "fault" : "") +
          '">' +
          technologyMark(n.title) +
          n.title +
          (simFail && n.failNode ? " · Fault" : "") +
          "</button>"
        );
      })
      .join("");

    var sel = a.nodes[curNode];
    $("#arch-insp").innerHTML =
      '<div><div class="m">STAGE INSPECTOR · ' +
      sel.sub.toUpperCase() +
      "</div>" +
      '<h3 style="margin:0.35rem 0">' +
      technologyMark(sel.title) +
      " " +
      sel.title +
      "</h3>" +
      '<p style="color:var(--ink);margin:0.35rem 0">' +
      sel.role +
      "</p>" +
      '<p style="color:var(--warn);font-size:0.88rem;margin-top:0.5rem"><b>Failure mode to watch:</b> ' +
      sel.risk +
      "</p></div>" +
      '<div><div class="m">ILLUSTRATIVE CLI CHECK</div>' +
      '<pre class="cd" style="margin-top:0.5rem">' +
      sel.check +
      "</pre>" +
      '<p class="m" style="margin-top:0.7rem">' +
      a.summary +
      "</p></div>";
  }
  if ($("#arch-components")) {
    $("#arch-components").addEventListener("click", function (e) {
      var b = e.target.closest("[data-component]");
      if (!b) return;
      curNode = +b.dataset.component;
      renderArch();
      $("#arch-components")
        .querySelector('[data-component="' + curNode + '"]')
        .focus();
    });
    $("#arch-tabs").addEventListener("click", function (e) {
      var b = e.target.closest(".arch-tab");
      if (!b) return;
      curArch = +b.dataset.ai;
      curNode = 0;
      simFail = false;
      S.click();
      renderArch();
      $("#arch-tabs")
        .querySelector('[data-ai="' + curArch + '"]')
        .focus();
    });
    $("#arch-svg").addEventListener("click", function (e) {
      var g = e.target.closest(".arch-node");
      if (!g) return;
      curNode = +g.dataset.ni;
      S.tick();
      renderArch();
      $("#arch-svg")
        .querySelector('[data-ni="' + curNode + '"]')
        .focus();
    });
    $("#arch-svg").addEventListener("keydown", function (e) {
      var g = e.target.closest(".arch-node");
      if (!g || !["Enter", " "].includes(e.key)) return;
      e.preventDefault();
      curNode = +g.dataset.ni;
      renderArch();
      $("#arch-svg")
        .querySelector('[data-ni="' + curNode + '"]')
        .focus();
    });
    $("#arch-sim-btn").onclick = function () {
      simFail = !simFail;
      if (simFail) {
        var idx = ARCHS[curArch].nodes.findIndex(function (n) {
          return n.failNode;
        });
        if (idx >= 0) curNode = idx;
      }
      S.click();
      renderArch();
    };
    $("#arch-tilt-btn").onclick = function () {
      isoMode = !isoMode;
      S.tick();
      renderArch();
    };
    renderArch();
  }
  const routePaths = {
    home: "/",
    work: "/projects/",
    gitops: "/projects/aws-eks-devsecops-gitops/",
    "ha-ai": "/projects/ai-inference-pipeline/",
    architecture: "/systems/",
    stack: "/expertise/",
    exp: "/experience/",
    about: "/about/",
    hobbies: "/off-duty/",
    resume: "/resume/",
    cases: "/case-studies/",
    "case-01": "/case-studies/aws-infrastructure-automation/",
    "case-02": "/case-studies/zero-downtime-microservices/",
    "case-03": "/case-studies/devsecops-pipeline/",
    "case-04": "/case-studies/observability-incident-response/",
    "case-05": "/case-studies/cloud-cost-finops/",
    "case-06": "/case-studies/scalable-ai-inference/",
    "case-07": "/case-studies/automated-software-delivery/",
    "case-08": "/case-studies/ai-assisted-kubernetes-troubleshooting/",
    "case-09": "/case-studies/infrastructure-operations-automation/",
    "case-glossary": "/case-studies/glossary/",
    "case-evidence": "/case-studies/engineering-practice/",
    "case-vocabulary": "/case-studies/vocabulary/",
    faq: "/faq/",
  };
  function oldRoute() {
    const id = location.hash.slice(1);
    if (Object.prototype.hasOwnProperty.call(routePaths, id)) {
      const dest = routePaths[id];
      if (location.pathname !== dest || location.hash) location.replace(dest);
    }
  }
  addEventListener("hashchange", oldRoute);
  oldRoute();
  /* ===== Resume PDF Download ===== */
  // Resume uses a native download link.
  /* ===== Contact Form ===== */
  if ($("#cf"))
    $("#cf").onsubmit = function (e) {
      e.preventDefault();
      location.href =
        "mailto:shivarajknr1997@gmail.com?subject=" +
        encodeURIComponent("[" + $("#ft").value + "] Enquiry from " + $("#fn").value) +
        "&body=" +
        encodeURIComponent($("#fm").value + "\n\n--\n" + $("#fn").value + "\n" + $("#fe").value);
    };

  var D = {
    "Cloud Platforms": [
      "Amazon Web Services (AWS)",
      "EC2",
      "S3",
      "VPC",
      "IAM",
      "RDS",
      "EKS",
      "ECS",
      "Amazon ECR",
      "Route 53",
      "CloudFront",
      "CloudWatch",
      "CloudTrail",
    ],
    "Infrastructure as Code & Configuration Management": [
      "Terraform",
      "AWS CloudFormation",
      "OpenTofu",
      "Ansible",
    ],
    "Containers & Orchestration": [
      "Docker",
      "Kubernetes",
      "Amazon EKS",
      "Amazon ECS",
      "Helm Charts",
      "Karpenter",
      "NGINX Ingress",
      "Kubernetes HPA",
    ],
    "CI/CD & GitOps": [
      "Jenkins",
      "Jenkins Multibranch Pipelines",
      "Argo CD",
      "GitHub Actions",
      "AWS CodePipeline",
      "Git",
      "GitHub",
      "Maven",
      "npm",
    ],
    "Monitoring & Observability": [
      "Prometheus",
      "Grafana",
      "OpenTelemetry",
      "ELK Stack",
      "Amazon CloudWatch",
      "SLI/SLO monitoring",
    ],
    "DevSecOps & Cloud Security": [
      "HashiCorp Vault",
      "Trivy",
      "SonarQube",
      "Static Application Security Testing (SAST)",
      "IAM Governance",
      "Security Groups",
      "Network ACLs",
    ],
    "Cloud Cost Optimization / FinOps": [
      "AWS Cost Explorer",
      "Kubecost",
      "EC2 Spot Instances",
      "Karpenter autoscaling",
      "resource tagging",
      "resource lifecycle rules",
    ],
    "Programming & Scripting": ["Python", "Bash", "YAML"],
    "Operating Systems": ["Linux (Amazon Linux, Ubuntu)", "Linux System Administration"],
    "AI Developer & Operations Tools": ["Amazon Q Developer", "GitHub Copilot", "K8sGPT"],
  };
  var K = Object.keys(D),
    u = {};
  K.forEach(function (k) {
    D[k].forEach(function (s) {
      u[s] = 1;
    });
  });
  if ($("#chips")) {
    $("#cnt").textContent =
      K.length + " engineering disciplines · Technologies listed in my professional résumé.";
    var ch = $("#chips"),
      sl = $("#sl");
    ch.replaceChildren();
    function renderSkills(k) {
      sl.replaceChildren();
      (k === "All" ? K : [k]).forEach(function (domain) {
        var card = document.createElement("article");
        card.className = "competency-card";
        var h = document.createElement("h3");
        h.textContent = domain;
        card.appendChild(h);
        var list = document.createElement("ul");
        D[domain].forEach(function (tool) {
          var li = document.createElement("li");
          li.textContent = tool;
          li.insertAdjacentHTML("afterbegin", technologyMark(tool));
          list.appendChild(li);
        });
        card.appendChild(list);
        sl.appendChild(card);
      });
      $("#used").textContent =
        k === "All" ? "Showing all engineering disciplines." : "Showing " + k + " technologies.";
    }
    ["All"].concat(K).forEach(function (k) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "cp";
      b.textContent = k;
      b.setAttribute("aria-pressed", String(k === "All"));
      b.onclick = function () {
        Array.from(ch.children).forEach(function (x) {
          x.setAttribute("aria-pressed", String(x === b));
        });
        renderSkills(k);
      };
      ch.appendChild(b);
    });
    renderSkills("All");
  }
})();
(function () {
  if (!document.getElementById("ed-chart")) return;
  const rows = [
    ["Provisioning time", 50, "Terraform, CloudFormation"],
    ["Mean time to resolution", 30, "Prometheus, Grafana, OpenTelemetry, CloudWatch"],
    ["Compute expenditure", 22, "Karpenter, EC2 Spot, Kubecost"],
  ];
  const target = document.getElementById("ed-chart"),
    index = document.getElementById("ed-index"),
    reduction = document.getElementById("ed-reduction");
  function render(isReduction) {
    target.replaceChildren();
    for (const [name, p] of rows) {
      const row = document.createElement("div");
      row.className = "ed-chart-row";
      const heading = document.createElement("strong");
      heading.textContent = name;
      row.append(heading);
      for (const [val, label, after] of isReduction
        ? [[p, p + "%", true]]
        : [
            [100, "100", false],
            [100 - p, String(100 - p), true],
          ]) {
        const line = document.createElement("div");
        line.className = "ed-barline" + (after ? " after" : "");
        line.innerHTML =
          '<div class="ed-track" role="img" aria-label="' +
          name +
          " " +
          (isReduction ? "reduction " : after ? "after " : "before ") +
          label +
          '"><i style="width:' +
          val +
          '%"></i></div><b>' +
          label +
          "</b>";
        row.append(line);
      }
      target.append(row);
    }
    index.setAttribute("aria-pressed", String(!isReduction));
    reduction.setAttribute("aria-pressed", String(isReduction));
    document.getElementById("ed-chart-note").textContent = isReduction
      ? "Reported percentage reduction · Larger is better"
      : "Baseline = 100 · Lower is better";
    document.querySelector(".ed-legend").hidden = isReduction;
    document.querySelector(".ed-legend").style.display = isReduction ? "none" : "flex";
  }
  index.onclick = () => render(false);
  reduction.onclick = () => render(true);
  render(false);
  document.getElementById("ed-export").onclick = () => {
    const content =
      "Metric,Reported outcome,Engineering levers\r\n" +
      rows.map(([name, p, tools]) => '"' + name + '","-' + p + '%","' + tools + '"').join("\r\n") +
      '\r\n"Microservices","15+","Argo CD GitOps"';
    const url = URL.createObjectURL(new Blob([content], { type: "text/csv;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "engineering-outcomes.csv";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
  };
})();
(function () {
  "use strict";
  var root = document.documentElement,
    b = document.getElementById("theme-toggle"),
    toast = document.getElementById("v3-toast"),
    timer;
  function notice(t) {
    toast.textContent = t;
    toast.hidden = false;
    clearTimeout(timer);
    timer = setTimeout(function () {
      toast.hidden = true;
    }, 3500);
  }
  function sync() {
    var dark = root.dataset.theme === "dark";
    b.textContent = dark ? "☀ Light" : "◐ Dark";
    b.setAttribute("aria-pressed", String(dark));
    b.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
    document.querySelector('meta[name="theme-color"]').content = dark ? "#1e2533" : "#f5f4f0";
    document.querySelector('meta[name="color-scheme"]').content = dark ? "dark" : "light";
  }
  sync();
  b.addEventListener("click", function () {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    try {
      localStorage.setItem("sk-theme", root.dataset.theme);
    } catch (e) {}
    sync();
    notice("Theme updated");
  });
  document.getElementById("cf")?.addEventListener("submit", function () {
    notice("Opening your email app. Send the message there.");
  });
})();
(function () {
  "use strict";
  var modal = document.getElementById("idx-modal"),
    opener = document.getElementById("idx-open"),
    close = document.getElementById("idx-close"),
    search = document.getElementById("v4-search"),
    clear = document.getElementById("v4-clear"),
    count = document.getElementById("v4-count"),
    current = document.getElementById("v4-current"),
    theme = document.getElementById("theme-toggle"),
    header = document.querySelector("header"),
    main = document.querySelector("main"),
    footer = document.querySelector("footer");
  var lastFocus = null,
    openState = false,
    selectedRoute = false;
  function active() {
    var view = document.querySelector("[data-v]:not([hidden])");
    return view ? view.dataset.v : "home";
  }
  function syncActive() {
    var id = active(),
      label = "Overview";
    document.querySelectorAll("#idx-content .idx-lnk").forEach(function (a) {
      var is = a.dataset.route === id;
      if (is) {
        a.setAttribute("aria-current", "page");
        label = a.firstElementChild.textContent;
      } else a.removeAttribute("aria-current");
    });
    current.textContent = "Currently viewing: " + label;
    header.querySelectorAll(".v4-group").forEach(function (d) {
      if (d.querySelector("a.on")) d.open = true;
    });
  }
  function filter() {
    var q = search.value.trim().toLowerCase(),
      n = 0;
    modal.querySelectorAll(".idx-col").forEach(function (g) {
      var visible = 0;
      g.querySelectorAll(".idx-lnk").forEach(function (a) {
        var match =
          !q || (a.textContent + " " + g.querySelector("h3").textContent).toLowerCase().includes(q);
        a.hidden = !match;
        if (match) {
          n++;
          visible++;
        }
      });
      g.hidden = !visible;
    });
    count.textContent = n + " sections";
    clear.hidden = !q;
    document.getElementById("v4-empty").hidden = !!n;
  }
  function preferences() {
    var b = document.getElementById("v4-theme");
    b.textContent = theme.textContent;
    b.setAttribute("aria-pressed", theme.getAttribute("aria-pressed"));
    b.setAttribute("aria-label", theme.getAttribute("aria-label"));
  }
  function setOpen(on) {
    if (openState === on) return;
    openState = on;
    if (on) lastFocus = document.activeElement;
    opener.setAttribute("aria-expanded", String(on));
    modal.classList.toggle("open", on);
    modal.setAttribute("aria-hidden", String(!on));
    document.documentElement.classList.toggle("v4-menu-open", on);
    [header, main, footer].forEach(function (x) {
      if (x) x.inert = on;
    });
    if (on) {
      selectedRoute = false;
      search.value = "";
      filter();
      syncActive();
      preferences();
      close.focus();
    } else {
      if (selectedRoute) {
        var heading = document.querySelector("[data-v]:not([hidden]) h1,[data-v]:not([hidden]) h2");
        if (heading) {
          heading.tabIndex = -1;
          heading.focus({ preventScroll: true });
        }
      } else if (lastFocus && lastFocus.isConnected) lastFocus.focus();
      else opener.focus();
      lastFocus = null;
    }
  }
  // Replace earlier onclick handlers; delegate route selection without fighting focus restoration.
  opener.onclick = function () {
    setOpen(true);
  };
  close.onclick = function () {
    setOpen(false);
  };
  modal.addEventListener("click", function (e) {
    if (e.target === modal) {
      setOpen(false);
      return;
    }
    var a = e.target.closest(".idx-lnk");
    if (a && !e.ctrlKey && !e.metaKey && !e.altKey && !e.shiftKey) {
      selectedRoute = true;
      setTimeout(function () {
        setOpen(false);
      }, 0);
    }
  });
  search.addEventListener("input", filter);
  clear.addEventListener("click", function () {
    search.value = "";
    filter();
    search.focus();
  });
  document.getElementById("v4-theme").onclick = function () {
    theme.click();
    preferences();
  };
  new MutationObserver(syncActive).observe(main, {
    subtree: true,
    attributes: true,
    attributeFilter: ["hidden"],
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && openState) {
      e.preventDefault();
      setOpen(false);
    } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      setOpen(true);
      search.focus();
    }
  });
  modal.addEventListener("keydown", function (e) {
    if (e.key !== "Tab") return;
    var a = Array.from(
      modal.querySelectorAll("a[href],button:not([disabled]),input:not([disabled])"),
    ).filter(function (x) {
      return x.getClientRects().length > 0;
    });
    if (!a.length) return;
    if (e.shiftKey && document.activeElement === a[0]) {
      e.preventDefault();
      a[a.length - 1].focus();
    } else if (!e.shiftKey && document.activeElement === a[a.length - 1]) {
      e.preventDefault();
      a[0].focus();
    }
  });
  modal.setAttribute("aria-hidden", "true");
  opener.setAttribute("aria-expanded", "false");
  filter();
  syncActive();
  preferences();
})();
(function () {
  "use strict";
  const paths = {
    home: "/",
    work: "/projects/",
    gitops: "/projects/aws-eks-devsecops-gitops/",
    "ha-ai": "/projects/ai-inference-pipeline/",
    architecture: "/systems/",
    stack: "/expertise/",
    exp: "/experience/",
    about: "/about/",
    hobbies: "/off-duty/",
    resume: "/resume/",
    cases: "/case-studies/",
    "case-01": "/case-studies/aws-infrastructure-automation/",
    "case-02": "/case-studies/zero-downtime-microservices/",
    "case-03": "/case-studies/devsecops-pipeline/",
    "case-04": "/case-studies/observability-incident-response/",
    "case-05": "/case-studies/cloud-cost-finops/",
    "case-06": "/case-studies/scalable-ai-inference/",
    "case-07": "/case-studies/automated-software-delivery/",
    "case-08": "/case-studies/ai-assisted-kubernetes-troubleshooting/",
    "case-09": "/case-studies/infrastructure-operations-automation/",
    "case-glossary": "/case-studies/glossary/",
    "case-evidence": "/case-studies/engineering-practice/",
    "case-vocabulary": "/case-studies/vocabulary/",
    faq: "/faq/",
  };
  const views = {
    leadership: {
      label: "BUSINESS OUTCOMES",
      title: "Engineering work with measurable results.",
      description:
        "Connect infrastructure decisions to delivery speed, operational reliability and cloud expenditure.",
      route: "exp",
      link: "View experience ↗",
      evidence: [
        ["50% lower provisioning time", "Modular Terraform and CloudFormation."],
        [
          "30% lower MTTR",
          "Monitoring and alerting across Prometheus, Grafana, OpenTelemetry and CloudWatch.",
        ],
        ["22% lower compute expenditure", "Karpenter, EC2 Spot Instances and Kubecost."],
      ],
    },
    recruiters: {
      label: "CANDIDATE SNAPSHOT",
      title: "A clear, résumé-aligned professional profile.",
      description:
        "Review role history, technical disciplines, education and certification status in one place.",
      route: "resume",
      link: "Review full résumé ↗",
      evidence: [
        [
          "4 years of engineering experience",
          "E-Mech Software Solutions Pvt. Ltd. · Sep 2022 – Sep 2026.",
        ],
        ["MCA · BCA", "Jain University and Rani Channamma University."],
        [
          "Certification status",
          "DevOps and Cloud Engineer certification; preparing for AWS Solutions Architect – Associate.",
        ],
      ],
    },
    developers: {
      label: "SOFTWARE DELIVERY",
      title: "From source code to a reliable cloud runtime.",
      description: "Explore automated build, test, containerization and GitOps release workflows.",
      route: "work",
      link: "Explore projects ↗",
      evidence: [
        ["Jenkins multibranch CI/CD", "Docker, Amazon ECR and GitHub webhooks."],
        ["15+ microservices", "Argo CD GitOps deployments supporting zero-downtime releases."],
        ["Kubernetes HPA", "Autoscaling for containerized AI inference workloads."],
      ],
    },
    quality: {
      label: "QUALITY & SECURITY",
      title: "Build quality and security into delivery.",
      description:
        "Review the documented CI/CD quality gates, vulnerability scanning and secrets management experience.",
      route: "gitops",
      link: "View DevSecOps project ↗",
      evidence: [
        ["Static code analysis", "SonarQube integrated into CI/CD workflows."],
        ["Container vulnerability scanning", "Trivy checks integrated into Jenkins pipelines."],
        ["Secrets management", "HashiCorp Vault used within CI/CD workflows."],
      ],
    },
    platform: {
      label: "PLATFORM ENGINEERING",
      title: "Infrastructure that can be automated and operated.",
      description:
        "Explore documented AWS infrastructure, Kubernetes, observability and cloud cost optimization responsibilities.",
      route: "architecture",
      link: "Explore system diagrams ↗",
      evidence: [
        [
          "Infrastructure as Code",
          "Modular Terraform and CloudFormation for multi-account AWS infrastructure.",
        ],
        ["Kubernetes & GitOps", "Amazon EKS, Helm and Argo CD."],
        [
          "Observability & FinOps",
          "Prometheus, Grafana, OpenTelemetry, CloudWatch, Karpenter and Kubecost.",
        ],
      ],
    },
  };
  const buttons = [...document.querySelectorAll("[data-lens]")];
  buttons.forEach((b) =>
    b.addEventListener("click", () => {
      const v = views[b.dataset.lens];
      if (!v) return;
      buttons.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      document.getElementById("corp-lens-label").textContent = v.label;
      document.getElementById("corp-lens-title").textContent = v.title;
      document.getElementById("corp-lens-description").textContent = v.description;
      const link = document.getElementById("corp-lens-link");
      link.href = paths[v.route];
      link.textContent = v.link;
      const target = document.getElementById("corp-lens-evidence");
      target.replaceChildren(
        ...v.evidence.map((pair) => {
          const box = document.createElement("div"),
            title = document.createElement("strong"),
            p = document.createElement("p");
          title.textContent = pair[0];
          p.textContent = pair[1];
          box.append(title, p);
          return box;
        }),
      );
    }),
  );
})();
(function () {
  "use strict";
  if (!document.getElementById("cs-search")) return;
  var input = document.getElementById("cs-search"),
    cards = Array.from(document.querySelectorAll("[data-cs-card]")),
    count = document.getElementById("cs-count"),
    empty = document.getElementById("cs-empty");
  input.addEventListener("input", function () {
    var q = input.value.trim().toLowerCase(),
      n = 0;
    cards.forEach(function (c) {
      c.hidden = !c.textContent.toLowerCase().includes(q);
      if (!c.hidden) n++;
    });
    count.textContent = n + " case " + (n === 1 ? "study" : "studies");
    empty.hidden = n !== 0;
  });
})();
(function () {
  "use strict";
  if (document.getElementById("faq-search")) {
    const s = document.getElementById("faq-search"),
      c = document.getElementById("faq-category"),
      items = [...document.querySelectorAll("[data-faq]")],
      count = document.getElementById("faq-count");
    function filter() {
      const query = s.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
      let n = 0;
      items.forEach((item) => {
        const match =
          (c.value === "all" || item.dataset.category === c.value) &&
          query.every((word) => item.textContent.toLowerCase().includes(word));
        item.hidden = !match;
        if (match) n++;
      });
      count.textContent = n + " of " + items.length + " questions";
      document.getElementById("faq-empty").hidden = n !== 0;
    }
    s.addEventListener("input", filter);
    c.addEventListener("change", filter);
    document.getElementById("faq-expand").addEventListener("click", () =>
      items.forEach((x) => {
        if (!x.hidden) x.open = true;
      }),
    );
    document
      .getElementById("faq-collapse")
      .addEventListener("click", () => items.forEach((x) => (x.open = false)));
    document.getElementById("faq-reset").addEventListener("click", () => {
      s.value = "";
      c.value = "all";
      items.forEach((x) => (x.open = false));
      filter();
      s.focus();
    });
    filter();
  }
  if (document.getElementById("vocab-search")) {
    const vs = document.getElementById("vocab-search"),
      terms = [...document.querySelectorAll("[data-vocab-term]")];
    function vocabFilter() {
      const q = vs.value.trim().toLowerCase();
      let n = 0;
      terms.forEach((t) => {
        t.hidden = !t.textContent.toLowerCase().includes(q);
        if (!t.hidden) n++;
      });
      document
        .querySelectorAll(".vocab-group")
        .forEach((g) => (g.hidden = !g.querySelector("[data-vocab-term]:not([hidden])")));
      document.getElementById("vocab-count").textContent = n + " of " + terms.length + " terms";
      document.getElementById("vocab-empty").hidden = n !== 0;
    }
    vs.addEventListener("input", vocabFilter);
    vocabFilter();
  }
})();

