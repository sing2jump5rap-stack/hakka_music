document.addEventListener("DOMContentLoaded", () => {
  const tabBtns = document.querySelectorAll(".tab-btn");
  const tabPanels = document.querySelectorAll(".tab-panel");

  tabBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      tabBtns.forEach(b => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      tabPanels.forEach(p => p.classList.remove("active"));
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      document.getElementById(btn.getAttribute("data-tab")).classList.add("active");
    });
  });

  const toastEl = document.getElementById("toast");
  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2400);
  }

  document.querySelectorAll(".copy-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const el = document.getElementById(btn.getAttribute("data-target"));
      if (!el || !el.value.trim()) {
        showToast("目前沒有可複製的內容喔！");
        return;
      }
      navigator.clipboard.writeText(el.value).then(() => {
        showToast("✅ 已成功複製到剪貼簿！");
      }).catch(() => {
        el.select();
        document.execCommand("copy");
        showToast("✅ 已複製到剪貼簿！");
      });
    });
  });

  function speakText(text, lang = "zh-TW") {
    if (!("speechSynthesis" in window)) {
      showToast("您的瀏覽器不支援語音朗讀功能");
      return;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = lang;
    utter.rate = 0.9;
    window.speechSynthesis.speak(utter);
  }

  const searchInput = document.getElementById("search-input");
  const categorySelect = document.getElementById("category-select");
  const resetFilterBtn = document.getElementById("reset-filter-btn");
  const dictTbody = document.getElementById("dict-tbody");
  const resultCount = document.getElementById("result-count");
  const zhLyricsInput = document.getElementById("zh-lyrics-input");

  function escapeHtml(str) {
    return String(str).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function renderDictionary() {
    const keyword = searchInput.value.trim().toLowerCase();
    const category = categorySelect.value;
    const filtered = VOCABULARY_DATA.filter(item => {
      if (category !== "all" && item.cat !== category) return false;
      if (!keyword) return true;
      return (
        item.hk.toLowerCase().includes(keyword) ||
        item.sixian.toLowerCase().includes(keyword) ||
        item.hailu.toLowerCase().includes(keyword) ||
        item.zh.toLowerCase().includes(keyword) ||
        item.en.toLowerCase().includes(keyword) ||
        item.ja.toLowerCase().includes(keyword)
      );
    });

    resultCount.textContent = filtered.length;
    if (filtered.length === 0) {
      dictTbody.innerHTML = `<tr><td colspan="7" style="text-align:center; padding: 28px; color: #64748b;">找不到符合「${escapeHtml(searchInput.value)}」的詞彙。</td></tr>`;
      return;
    }

    dictTbody.innerHTML = filtered.map(item => `
      <tr>
        <td>
          <div class="hakka-word">${escapeHtml(item.hk)}</div>
          <span class="tag-cat">${escapeHtml(item.cat)}</span>
        </td>
        <td class="pinyin-cell">${escapeHtml(item.sixian)}</td>
        <td class="pinyin-cell">${escapeHtml(item.hailu)}</td>
        <td>${escapeHtml(item.zh)}</td>
        <td>${escapeHtml(item.en)}</td>
        <td>${escapeHtml(item.ja)}</td>
        <td>
          <div class="action-btns">
            <button type="button" class="btn btn-sm btn-outline speak-btn" data-text="${escapeHtml(item.zh)}" data-lang="zh-TW">🔊 華/客</button>
            <button type="button" class="btn btn-sm btn-outline speak-btn" data-text="${escapeHtml(item.en)}" data-lang="en-US">🔊 EN</button>
            <button type="button" class="btn btn-sm btn-primary add-word-btn" data-zh="${escapeHtml(item.zh)}">➕ 寫詞</button>
          </div>
        </td>
      </tr>
    `).join("");

    dictTbody.querySelectorAll(".speak-btn").forEach(btn => {
      btn.addEventListener("click", () => speakText(btn.getAttribute("data-text"), btn.getAttribute("data-lang")));
    });
    dictTbody.querySelectorAll(".add-word-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const word = btn.getAttribute("data-zh");
        zhLyricsInput.value = (zhLyricsInput.value ? zhLyricsInput.value + "\n" : "") + word;
        showToast(`已將「${word}」加入歌詞草稿區！`);
      });
    });
  }

  searchInput.addEventListener("input", renderDictionary);
  categorySelect.addEventListener("change", renderDictionary);
  resetFilterBtn.addEventListener("click", () => {
    searchInput.value = "";
    categorySelect.value = "all";
    renderDictionary();
  });
  renderDictionary();

  const loadSampleLyricsBtn = document.getElementById("load-sample-lyrics-btn");
  const convertLyricsBtn = document.getElementById("convert-lyrics-btn");
  const clearLyricsBtn = document.getElementById("clear-lyrics-btn");
  const convDialectSelect = document.getElementById("conv-dialect");
  const sunoLangMixSelect = document.getElementById("suno-lang-mix");
  const sunoLyricsOutput = document.getElementById("suno-lyrics-output");
  const phoneticBreakdown = document.getElementById("phonetic-breakdown");

  document.querySelectorAll(".sub-tab").forEach(st => {
    st.addEventListener("click", () => {
      document.querySelectorAll(".sub-tab").forEach(b => b.classList.remove("active"));
      document.querySelectorAll(".out-box").forEach(box => box.classList.remove("active"));
      st.classList.add("active");
      document.getElementById(st.getAttribute("data-out") + "-box").classList.add("active");
    });
  });

  loadSampleLyricsBtn.addEventListener("click", () => {
    zhLyricsInput.value = `[Verse 1]
山風吹過桐花開
媽媽煮的擂茶香
小女孩唱歌真好聽

[Chorus]
感謝有你陪伴我
一起走在故鄉的山路
客家的歌聲傳到遠方`;
    showToast("已載入範例中文歌詞！");
  });

  clearLyricsBtn.addEventListener("click", () => {
    zhLyricsInput.value = "";
    sunoLyricsOutput.value = "";
    phoneticBreakdown.innerHTML = `<p class="empty-msg">已清空，請輸入中文歌詞後點擊轉換。</p>`;
  });

  const sortedRules = [...ZH_TO_HAKKA_RULES].sort((a, b) => b.zh.length - a.zh.length);

  function translateLineToHakka(line, dialect) {
    let hkText = line;
    let matchedItems = [];
    sortedRules.forEach(rule => {
      if (hkText.includes(rule.zh)) {
        const py = dialect === "sixian" ? rule.sixian : rule.hailu;
        hkText = hkText.split(rule.zh).join(rule.hk);
        matchedItems.push({ zh: rule.zh, hk: rule.hk, py, en: rule.en, ja: rule.ja });
      }
    });

    let phoneticPreview = line;
    sortedRules.forEach(rule => {
      if (phoneticPreview.includes(rule.zh)) {
        const py = dialect === "sixian" ? rule.sixian : rule.hailu;
        phoneticPreview = phoneticPreview.split(rule.zh).join(` ${py} `);
      }
    });
    phoneticPreview = phoneticPreview.replace(/\s+/g, " ").trim();

    return {
      original: line,
      hkText,
      phoneticPreview,
      enHints: matchedItems.map(m => m.en).join(", "),
      jaHints: matchedItems.map(m => m.ja).join("・")
    };
  }

  convertLyricsBtn.addEventListener("click", () => {
    const raw = zhLyricsInput.value.trim();
    if (!raw) {
      showToast("請先輸入中文歌詞再進行轉換！");
      return;
    }

    const dialect = convDialectSelect.value;
    const mixMode = sunoLangMixSelect.value;
    const dialectLabel = dialect === "sixian" ? "Sixian Hakka (四縣腔)" : "Hailu Hakka (海陸腔)";
    const lines = raw.split(/\r?\n/);
    let sunoOutputLines = [`/// Suno AI Multilingual Lyrics Format ///`, `/// Vocal Dialect: ${dialectLabel} ///`, ""];
    let breakdownHtml = [];
    let currentSection = "Verse";

    lines.forEach((line, index) => {
      const trimmed = line.trim();
      if (!trimmed) {
        sunoOutputLines.push("");
        return;
      }
      if (/^\[.*\]$/.test(trimmed)) {
        currentSection = trimmed;
        sunoOutputLines.push(trimmed);
        breakdownHtml.push(`<div class="breakdown-item"><strong>${escapeHtml(trimmed)}</strong></div>`);
        return;
      }

      const res = translateLineToHakka(trimmed, dialect);
      sunoOutputLines.push(`${res.hkText} (${res.phoneticPreview})`);

      if (mixMode === "hakka-zh" && res.hkText !== res.original) {
        sunoOutputLines.push(`[Mandarin Harmony] ${res.original}`);
      } else if (mixMode === "hakka-en" && res.enHints && (currentSection.toLowerCase().includes("chorus") || index % 2 === 1)) {
        sunoOutputLines.push(`[English Hook] ${res.enHints}`);
      } else if (mixMode === "hakka-ja" && res.jaHints && index % 2 === 1) {
        sunoOutputLines.push(`[Japanese Verse] ${res.jaHints}`);
      }

      breakdownHtml.push(`
        <div class="breakdown-item">
          <div class="breakdown-zh">原句：${escapeHtml(res.original)}</div>
          <div class="breakdown-hk">客語建議：${escapeHtml(res.hkText)}</div>
          <div class="breakdown-py">拼音參考：${escapeHtml(res.phoneticPreview)}</div>
        </div>
      `);
    });

    sunoLyricsOutput.value = sunoOutputLines.join("\n");
    phoneticBreakdown.innerHTML = breakdownHtml.join("");
    showToast("✨ 已完成客語拼音轉譯與 Suno 多國語言格式化！");
  });

  const songThemeSelect = document.getElementById("song-theme");
  const songGenreSelect = document.getElementById("song-genre");
  const songDialectSelect = document.getElementById("song-dialect");
  const vocalTypeSelect = document.getElementById("vocal-type");
  const generateSongBtn = document.getElementById("generate-song-btn");
  const randomIdeaBtn = document.getElementById("random-idea-btn");
  const stylePromptOut = document.getElementById("style-prompt-out");
  const songLyricsOut = document.getElementById("song-lyrics-out");
  const songMetaBadges = document.getElementById("song-meta-badges");

  const genrePrompts = {
    "folk-acoustic": "Taiwanese Hakka acoustic folk, fingerstyle acoustic guitar, gentle bamboo flute, warm strings, 86 BPM",
    "city-pop": "1980s Asian City Pop, Hakka vocals, funky slap bass, lush electric piano, retro synth brass, 108 BPM",
    "hiphop-trap": "Hakka melodic hip-hop, boom bap drums, traditional Hakka Bayin suona sample, deep 808 bass, 94 BPM",
    "indie-rock": "Taiwanese indie rock band, anthemic chorus, overdriven electric guitar, energetic live drums, 128 BPM",
    "lofi-chill": "Lo-fi chillhop R&B, Hakka soulful vocals, soft rain texture, warm Rhodes chords, guzheng pluck, 78 BPM",
    "electronic-folk": "Folktronica, traditional Hakka mountain song vocal sample fused with organic downtempo house beat, 118 BPM"
  };

  const langPromptTags = {
    "sixian-en": "Bilingual Hakka (Sixian dialect) and English vocals, cross-cultural pop",
    "hailu-zh": "Bilingual Hakka (Hailu dialect) and Mandarin Chinese vocals, emotional storytelling",
    "sixian-ja": "Bilingual Hakka (Sixian dialect) and Japanese vocals, nostalgic Asian folk ballad",
    "pure-hakka": "Authentic Taiwanese Hakka duet (Sixian and Hailu dialects), rich vocal harmonies"
  };

  function generateSongConcept() {
    const themeKey = songThemeSelect.value;
    const genreKey = songGenreSelect.value;
    const dialectKey = songDialectSelect.value;
    const vocalVal = vocalTypeSelect.value;
    const template = SONG_TEMPLATES[themeKey];
    const fullStylePrompt = `${genrePrompts[genreKey]}, ${langPromptTags[dialectKey]}, ${vocalVal}, high fidelity studio production`;
    stylePromptOut.value = fullStylePrompt;

    const themeText = songThemeSelect.options[songThemeSelect.selectedIndex].text.split("(")[0].trim();
    const genreText = songGenreSelect.options[songGenreSelect.selectedIndex].text.split("(")[0].trim();
    const dialectText = songDialectSelect.options[songDialectSelect.selectedIndex].text.split("(")[0].trim();

    songMetaBadges.innerHTML = `
      <span class="meta-badge">📌 建議歌名：${escapeHtml(template.title)}</span>
      <span class="meta-badge">🎨 主題：${escapeHtml(themeText)}</span>
      <span class="meta-badge">🎸 曲風：${escapeHtml(genreText)}</span>
      <span class="meta-badge">🗣️ 語言：${escapeHtml(dialectText)}</span>
    `;

    const lyricsBody = template.lyrics[dialectKey] || template.lyrics["sixian-en"];
    songLyricsOut.value = `【歌曲名稱】${template.title}\n【推薦 Suno Style】${fullStylePrompt}\n\n${lyricsBody}`;
  }

  generateSongBtn.addEventListener("click", () => {
    generateSongConcept();
    showToast("🎵 已生成全新客語 AI 歌曲創作企劃！");
  });

  randomIdeaBtn.addEventListener("click", () => {
    [songThemeSelect, songGenreSelect, songDialectSelect, vocalTypeSelect].forEach(sel => {
      sel.selectedIndex = Math.floor(Math.random() * sel.options.length);
    });
    generateSongConcept();
    showToast("🎲 已隨機抽取靈感組合！");
  });

  generateSongConcept();
});
