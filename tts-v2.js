(() => {
  "use strict";

  const audios = Array.from(document.querySelectorAll("audio[data-role]"));
  const abButtons = Array.from(document.querySelectorAll("button.ab-btn"));
  const tabButtons = Array.from(document.querySelectorAll("button.tab-btn"));
  const panels = Array.from(document.querySelectorAll("[data-panel]"));
  const refToggle = document.getElementById("toggle-refs");

  /** @type {{ btn: HTMLButtonElement; timer: number | null; stage: "old" | "new" | null; oldAudio: HTMLAudioElement; newAudio: HTMLAudioElement } | null} */
  let activeSeq = null;

  function resetAbButton(btn) {
    btn.classList.remove("is-running");
    btn.setAttribute("aria-pressed", "false");
    const label = btn.getAttribute("data-idle-label") || "连续对比：旧版 → 新版";
    btn.textContent = label;
  }

  function stopSequence(pauseAudio) {
    if (!activeSeq) return;
    const seq = activeSeq;
    activeSeq = null;
    if (seq.timer !== null) {
      window.clearTimeout(seq.timer);
    }
    resetAbButton(seq.btn);
    if (pauseAudio) {
      seq.oldAudio.pause();
      seq.newAudio.pause();
    }
  }

  function pauseOthers(except) {
    for (const a of audios) {
      if (a !== except && !a.paused) {
        a.pause();
      }
    }
  }

  function setTrackState(audio, playing) {
    const track = audio.closest(".track");
    if (track) {
      track.classList.toggle("is-playing", playing);
    }
    const card = audio.closest(".emo-card");
    if (card) {
      if (playing) {
        card.classList.add("has-playing");
      } else {
        const stillPlaying = Array.from(card.querySelectorAll("audio")).some((x) => !x.paused && !x.ended);
        if (!stillPlaying) card.classList.remove("has-playing");
      }
    }
  }

  for (const a of audios) {
    a.addEventListener("play", () => {
      // If user manually clicked a different audio outside the active A->B sequence, cancel sequence
      if (activeSeq && a !== activeSeq.oldAudio && a !== activeSeq.newAudio) {
        stopSequence(false);
      }
      pauseOthers(a);
      setTrackState(a, true);
    });

    a.addEventListener("pause", () => {
      setTrackState(a, false);
    });

    a.addEventListener("ended", () => {
      setTrackState(a, false);
      if (!activeSeq) return;
      if (activeSeq.stage === "old" && a === activeSeq.oldAudio) {
        const seq = activeSeq;
        seq.btn.textContent = "即将切换新版 v2…（点击停止）";
        seq.timer = window.setTimeout(() => {
          if (activeSeq !== seq) return;
          seq.timer = null;
          seq.stage = "new";
          seq.btn.textContent = "正在播放新版 v2…（点击停止）";
          seq.newAudio.currentTime = 0;
          seq.newAudio.play().catch(() => {
            stopSequence(false);
          });
        }, 320);
      } else if (activeSeq.stage === "new" && a === activeSeq.newAudio) {
        stopSequence(false);
      }
    });
  }

  for (const btn of abButtons) {
    btn.addEventListener("click", () => {
      const card = btn.closest(".emo-card");
      if (!card) return;
      const oldAudio = card.querySelector('audio[data-role="old"]');
      const newAudio = card.querySelector('audio[data-role="new"]');
      if (!(oldAudio instanceof HTMLAudioElement) || !(newAudio instanceof HTMLAudioElement)) return;

      // Toggle off if this card's sequence is already running
      if (activeSeq && activeSeq.btn === btn) {
        stopSequence(true);
        return;
      }

      stopSequence(true);
      pauseOthers(null);

      activeSeq = { btn, timer: null, stage: "old", oldAudio, newAudio };
      btn.classList.add("is-running");
      btn.setAttribute("aria-pressed", "true");
      btn.textContent = "正在播放旧版 v1…（点击停止）";
      oldAudio.currentTime = 0;
      oldAudio.play().catch(() => {
        stopSequence(false);
      });
    });
  }

  for (const tab of tabButtons) {
    tab.addEventListener("click", () => {
      const target = tab.getAttribute("data-tab") || "all";
      for (const b of tabButtons) {
        const active = b === tab;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", active ? "true" : "false");
      }
      for (const p of panels) {
        const key = p.getAttribute("data-panel");
        p.hidden = target !== "all" && key !== target;
      }
    });
  }

  if (refToggle instanceof HTMLInputElement) {
    const syncRefVisibility = () => {
      document.body.classList.toggle("hide-refs", !refToggle.checked);
    };
    refToggle.addEventListener("change", syncRefVisibility);
    syncRefVisibility();
  }

  // Accessible chart lightbox using native <dialog>
  const chartBtn = document.getElementById("chart-zoom-btn");
  const chartDialog = document.getElementById("chart-dialog");
  const chartClose = document.getElementById("chart-close-btn");
  if (chartBtn && chartDialog instanceof HTMLDialogElement) {
    chartBtn.addEventListener("click", () => {
      if (typeof chartDialog.showModal === "function") {
        chartDialog.showModal();
      }
    });
    if (chartClose) {
      chartClose.addEventListener("click", () => chartDialog.close());
    }
    chartDialog.addEventListener("click", (ev) => {
      if (ev.target === chartDialog) chartDialog.close();
    });
  }
})();
