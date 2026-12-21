const urlInput = document.getElementById("dashboardUrl");
const syncBtn = document.getElementById("syncBtn");
const openBtn = document.getElementById("openBtn");
const statusEl = document.getElementById("status");

function setStatus(kind, text) {
  statusEl.className = kind;
  statusEl.textContent = text;
}

// Restore saved dashboard URL
chrome.storage.local.get(["dashboardUrl"], (res) => {
  if (res.dashboardUrl) {
    urlInput.value = res.dashboardUrl;
  }
});

urlInput.addEventListener("change", () => {
  const cleaned = urlInput.value.trim().replace(/\/+$/, "");
  urlInput.value = cleaned || "http://localhost:3000";
  chrome.storage.local.set({ dashboardUrl: urlInput.value });
});

openBtn.addEventListener("click", () => {
  const baseUrl = (urlInput.value.trim() || "http://localhost:3000").replace(/\/+$/, "");
  chrome.tabs.create({ url: baseUrl });
});

syncBtn.addEventListener("click", async () => {
  const baseUrl = (urlInput.value.trim() || "http://localhost:3000").replace(/\/+$/, "");
  chrome.storage.local.set({ dashboardUrl: baseUrl });

  syncBtn.disabled = true;
  setStatus("info", "Reading your solved history from LeetCode...");

  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    if (!tab?.id || !tab.url || !tab.url.startsWith("https://leetcode.com")) {
      throw new Error(
        "Please switch to an open https://leetcode.com tab (logged into your account) and try again."
      );
    }

    // Execute inside the authenticated leetcode.com tab so session cookies are included
    const [{ result }] = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: async () => {
        const res = await fetch("https://leetcode.com/api/problems/all/", {
          credentials: "include",
        });
        if (!res.ok) {
          return { error: `LeetCode returned HTTP ${res.status}` };
        }
        const data = await res.json();
        if (!data.user_name) {
          return { error: "You do not appear to be signed into LeetCode in this tab." };
        }

        const solvedIds = [];
        const attemptedIds = [];
        for (const pair of data.stat_status_pairs || []) {
          const fid = pair?.stat?.frontend_question_id;
          if (!Number.isInteger(fid)) continue;
          if (pair.status === "ac") solvedIds.push(fid);
          else if (pair.status === "notac") attemptedIds.push(fid);
        }

        return {
          username: data.user_name,
          totalSolved: data.num_solved ?? solvedIds.length,
          easySolved: data.ac_easy ?? 0,
          mediumSolved: data.ac_medium ?? 0,
          hardSolved: data.ac_hard ?? 0,
          solvedIds,
          attemptedIds,
        };
      },
    });

    if (!result || result.error) {
      throw new Error(result?.error || "Could not read LeetCode problem list.");
    }

    setStatus(
      "info",
      `Found ${result.solvedIds.length} solved & ${result.attemptedIds.length} attempted for @${result.username}. Sending to dashboard...`
    );

    const syncRes = await fetch(`${baseUrl}/api/sync/extension`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify(result),
    });

    const syncJson = await syncRes.json().catch(() => ({}));
    if (!syncRes.ok) {
      throw new Error(syncJson.error || `Dashboard returned HTTP ${syncRes.status}`);
    }

    setStatus(
      "ok",
      `Synced @${result.username}! ${result.solvedIds.length} total LeetCode solves checked -> ${syncJson.totalRoadmapSolved} / ${syncJson.totalRoadmapCount} roadmap problems are now marked Solved (+${syncJson.roadmapSolvedNewlyMarked} newly updated). Refresh your dashboard!`
    );
  } catch (err) {
    setStatus("err", err instanceof Error ? err.message : String(err));
  } finally {
    syncBtn.disabled = false;
  }
});
