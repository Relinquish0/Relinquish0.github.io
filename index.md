---
layout: homepage
permalink: /
title: Home
---

# <span data-i18n-en="👋 About Me" data-i18n-zh="👋 关于我">👋 About Me</span>

<section class="about-intro">
  <p class="about-intro__lead">
    <span
      data-i18n-en="I am a Ph.D. student in Physics at The Chinese University of Hong Kong, Shenzhen, working under the supervision of"
      data-i18n-zh="我现为香港中文大学（深圳）物理学博士研究生，师从 "
    >I am a Ph.D. student in Physics at The Chinese University of Hong Kong, Shenzhen, working under the supervision of </span>
    <a
      href="https://weitangligroup.com/"
      target="_blank"
      rel="noopener noreferrer"
      data-i18n-en="Prof. Weitang Li"
      data-i18n-zh="李维唐教授"
    >Prof. Weitang Li</a>
    <span
      data-i18n-en=". My research focuses on tensor network methods and quantum dynamics, with an emphasis on developing accurate and efficient computational approaches to investigate complex quantum many-body systems and related physical phenomena."
      data-i18n-zh="。我的研究主要聚焦于张量网络方法和量子动力学，重点在于发展并应用准确且高效的计算方法，以研究复杂的量子多体系统及相关物理现象。。"
    >. My research focuses on tensor network methods and quantum dynamics, with a particular interest in developing and applying accurate, efficient computational approaches to the study of complex physical systems. More broadly, I am interested in leveraging advanced numerical and theoretical tools to gain deeper insight into challenging problems in quantum many-body systems and related physical phenomena.</span>
  </p>
</section>

<section class="education-card">
  <div class="education-card__header">
    <div class="education-card__title">
      <i class="fa-solid fa-school"></i>
      <span data-i18n-en="Education" data-i18n-zh="教育背景">Education</span>
    </div>
  </div>

  <div class="education-timeline">
    <article class="education-item">
      <div class="education-item__marker">
        <span class="education-item__icon">
          <i class="fa-solid fa-user-graduate"></i>
        </span>
      </div>

      <div class="education-item__content">
        <div class="education-item__top">
          <h3>
            <span
              data-i18n-en="The Chinese University of Hong Kong, Shenzhen"
              data-i18n-zh="香港中文大学（深圳）"
            >The Chinese University of Hong Kong, Shenzhen</span>
          </h3>
          <p class="education-item__dates">
            <i class="fa-regular fa-calendar"></i>
            <span data-i18n-en="Sep 2025 - Present" data-i18n-zh="2025年9月 - 至今">Sep 2025 - Present</span>
          </p>
        </div>

        <p class="education-item__degree">
          <span data-i18n-en="Ph.D. in Physics" data-i18n-zh="物理学博士">Ph.D. in Physics</span>
        </p>
        <p class="education-item__meta">
          <i class="fa-solid fa-building-columns"></i>
          <span data-i18n-en="School of Science and Engineering" data-i18n-zh="理工学院">School of Science and Engineering</span>
        </p>
        <p class="education-item__meta">
          <i class="fa-regular fa-user"></i>
          <span data-i18n-en="Supervisor: Prof. Weitang Li" data-i18n-zh="导师：李维唐教授">Supervisor: Prof. Weitang Li</span>
        </p>
      </div>
    </article>

    <article class="education-item">
      <div class="education-item__marker">
        <span class="education-item__icon">
          <i class="fa-solid fa-graduation-cap"></i>
        </span>
      </div>

      <div class="education-item__content">
        <div class="education-item__top">
          <h3>
            <span data-i18n-en="Sun Yat-sen University" data-i18n-zh="中山大学">Sun Yat-sen University</span>
          </h3>
          <p class="education-item__dates">
            <i class="fa-regular fa-calendar"></i>
            <span data-i18n-en="Sep 2021 - Jun 2025" data-i18n-zh="2021年9月 - 2025年6月">Sep 2021 - Jun 2025</span>
          </p>
        </div>

        <p class="education-item__degree">
          <span
            data-i18n-en="B.Sc in Opto-electro Information Science and Engineering"
            data-i18n-zh="光电信息科学与工程学士"
          >B.Sc in Opto-electro Information Science and Engineering</span>
        </p>
        <p class="education-item__meta">
          <i class="fa-solid fa-building-columns"></i>
          <span data-i18n-en="School of Physics" data-i18n-zh="物理学院">School of Physics</span>
        <p class="education-item__meta">
          <i class="fa-regular fa-user"></i>
          <span data-i18n-en="Supervisor: Prof. Xiao Zhang" data-i18n-zh="导师：张笑教授">Supervisor: Prof. Xiao Zhang</span>
        </p>
        </p>
      </div>
    </article>
  </div>
</section>

<section class="education-card publication-card" id="publications" aria-labelledby="publications-title">
  <div class="education-card__header">
    <div class="education-card__title">
      <i class="fa-solid fa-book-open"></i>
      <span id="publications-title" data-i18n-en="Publications" data-i18n-zh="论文发表">Publications</span>
    </div>
  </div>

  <div class="publication-list">
    <article class="publication-item" aria-labelledby="multigpu-title">
      <figure class="publication-item__figure">
        <a href="{{ '/assets/img/publications/multigpu-tdvp.png' | relative_url }}" target="_blank" rel="noopener noreferrer">
          <img src="{{ '/assets/img/publications/multigpu-tdvp.png' | relative_url }}" alt="Graphical overview of scalable, accurate and efficient multiset tensor network quantum dynamics distributed across four GPUs" width="988" height="849" loading="lazy">
        </a>
      </figure>
      <div class="publication-item__content">
        <p class="publication-item__venue"><span data-i18n-en="arXiv preprint" data-i18n-zh="arXiv 预印本">arXiv preprint</span> <span aria-hidden="true">·</span> <time datetime="2026-11-30">2026</time></p>
        <h3 class="publication-item__title" id="multigpu-title">
          <a href="https://arxiv.org/abs/2611.40851" target="_blank" rel="noopener noreferrer">Scalable Multi-GPU Multiset Tensor Network State for Quantum Dynamics</a>
        </h3>
        <p class="publication-item__authors"><strong>Jinjun Zeng</strong>, Zirui Sheng, Jianpeng Chen, Cunxi Gong, Weitang Li</p>
        <p class="publication-item__summary" data-i18n-en="We distribute multiset tensor network quantum dynamics across GPUs to simulate large electron–vibrational systems. On a 21 × 21 Holstein lattice, eight GPUs deliver a 4.5× speedup and use 7× less peak memory per GPU, enabling quantum benchmarks of exciton transport and molecular spectra." data-i18n-zh="我们将多组态张量网络量子动力学分布到多块 GPU 上，用于模拟大规模电子–振动耦合体系。在 21 × 21 Holstein 晶格上，八块 GPU 实现了 4.5 倍加速，单卡峰值显存降至约七分之一，为激子输运和分子光谱提供全量子基准。">We distribute multiset tensor network quantum dynamics across GPUs to simulate large electron–vibrational systems. On a 21 × 21 Holstein lattice, eight GPUs deliver a 4.5× speedup and use 7× less peak memory per GPU, enabling quantum benchmarks of exciton transport and molecular spectra.</p>
        <div class="publication-item__links">
          <a href="https://arxiv.org/abs/2611.40851" target="_blank" rel="noopener noreferrer">arXiv:2611.40851</a>
          <a href="https://arxiv.org/pdf/2611.40851" target="_blank" rel="noopener noreferrer">PDF</a>
        </div>
      </div>
    </article>

    <article class="publication-item" aria-labelledby="observer-title">
      <figure class="publication-item__figure">
        <a href="{{ '/assets/img/publications/wigners-friend.jpg' | relative_url }}" target="_blank" rel="noopener noreferrer">
          <img src="{{ '/assets/img/publications/wigners-friend.jpg' | relative_url }}" alt="Figure 1: Alice and the AI observer Bob measure entangled qubits and report selected outcomes to a super observer in an extended Wigner's friend experiment" width="825" height="651" loading="lazy">
        </a>
        <figcaption data-i18n-en="Figure 1 · AI-assisted observer experiment" data-i18n-zh="图 1 · AI 辅助的观测者实验">Figure 1 · AI-assisted observer experiment</figcaption>
      </figure>
      <div class="publication-item__content">
        <p class="publication-item__venue">New Journal of Physics <span aria-hidden="true">·</span> <time datetime="2025">2025</time></p>
        <h3 class="publication-item__title" id="observer-title">
          <a href="https://iopscience.iop.org/article/10.1088/1367-2630/ae0821" target="_blank" rel="noopener noreferrer">
            Towards a human-like observer: applying deep learning in an extended Wigner&apos;s friend experiment
          </a>
        </h3>
        <p class="publication-item__authors"><strong>Jinjun Zeng</strong>, Xiao Zhang</p>
        <p class="publication-item__summary" data-i18n-en="We introduce a neural-network observer into an extended Wigner’s friend experiment. Simulations and three complementary metrics probe how learned cognition shapes measurement records, offering a framework for investigating observer consistency and the quantum measurement problem." data-i18n-zh="我们在扩展的维格纳朋友实验中引入神经网络观测者，结合数值模拟与三种互补指标，研究学习形成的认知如何影响测量记录，为探究观测者一致性与量子测量问题提供实验框架。">We introduce a neural-network observer into an extended Wigner’s friend experiment. Simulations and three complementary metrics probe how learned cognition shapes measurement records, offering a framework for investigating observer consistency and the quantum measurement problem.</p>
        <p class="publication-item__citation">New Journal of Physics 27 (10), 104502</p>
        <div class="publication-item__links">
          <a href="https://iopscience.iop.org/article/10.1088/1367-2630/ae0821" target="_blank" rel="noopener noreferrer">
            DOI: 10.1088/1367-2630/ae0821
          </a>
        </div>
      </div>
    </article>
  </div>
</section>
