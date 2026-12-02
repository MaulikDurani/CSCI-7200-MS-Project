"use strict";
try {
  let getDistance = function(aprime, bprime) {
    const a = aprime.toLowerCase().trim();
    const b = bprime.toLowerCase().trim();
    if (a.length === 0)
      return b.length;
    if (b.length === 0)
      return a.length;
    const matrix = [];
    for (let i = 0; i <= b.length; i += 1) {
      matrix[i] = [i];
    }
    for (let j = 0; j <= a.length; j += 1) {
      matrix[0][j] = j;
    }
    for (let _i = 1; _i <= b.length; _i += 1) {
      for (let _j = 1; _j <= a.length; _j += 1) {
        if (b.charAt(_i - 1) === a.charAt(_j - 1)) {
          matrix[_i][_j] = matrix[_i - 1][_j - 1];
        } else {
          matrix[_i][_j] = Math.min(matrix[_i - 1][_j - 1] + 1, matrix[_i][_j - 1] + 1, matrix[_i - 1][_j] + 1);
        }
      }
    }
    return matrix[b.length][a.length];
  }, getNormalizedDistance = function(a, b) {
    const normalizationFactor = Math.max(a.length, b.length);
    return getDistance(a, b) / normalizationFactor;
  }, getPastItems = function() {
    const pastItemsRaw = localStorage.getItem(localStorageKey);
    const pastItems = JSON.parse(pastItemsRaw);
    return pastItems;
  }, setPastItems = function(newItems) {
    const items = JSON.stringify(newItems);
    if (items) {
      localStorage.setItem(localStorageKey, items);
    }
  }, filterExpiredItems = function(items) {
    return Object.keys(items).reduce((acc, itemKey) => {
      const value = items[itemKey];
      const nowTime = new Date().getTime();
      const lastModifiedTime = new Date(value && value.lastModified);
      const timeElapsed = nowTime - lastModifiedTime.getTime();
      if (timeElapsed < liveBlogTTL)
        return {
          ...acc,
          [itemKey]: value
        };
      return acc;
    }, {});
  }, getExistingImpression = function() {
    function getEvent(resolve) {
      const existing = window.dataLayer.find((d) => {
        return d.event === "impression" && d.block && d.block.label === "Spotlight";
      });
      if (!existing) {
        setTimeout(() => {
          getEvent(resolve);
        }, 100);
        return;
      }
      resolve(existing);
    }
    return new Promise(getEvent);
  }, createCardData = function(index, label, url) {
    return {
      card: {
        index,
        id: "100000007713799",
        type: "styln-live-updates",
        url,
        label
      }
    };
  }, fireImpressionEvents = function() {
    const headings = document.getElementsByClassName(SECTION_CLASSNAME);
    getExistingImpression().then((base) => {
      for (let i = 0; i < headings.length; i += 1) {
        const heading = headings[i].innerText.toLowerCase();
        const url = headings[i].parentNode.href;
        const trackingData = {
          ...base,
          ...createCardData(i, heading, url)
        };
        window.dataLayer.push(trackingData);
      }
    });
  }, handleIntersection = function(el) {
    return (entries, observer) => {
      const entry = entries[0];
      if (entry.isIntersecting && entry.intersectionRatio > 0.1) {
        observer.unobserve(el);
        fireImpressionEvents();
      }
    };
  }, sendResizeToApps = function() {
    try {
      if (document.querySelector("#programming-list"))
        return;
      const el = document.getElementById(CONTAINER_ID);
      const height = Math.ceil(el.offsetHeight);
      const message = JSON.stringify({
        id: 0,
        type: "resize",
        options: {
          height
        }
      });
      window.NYTG.enqueue(message);
    } catch (e) {
    }
  };
  const CONTAINER_ID = "styln-hp-lbs";
  const HEADING_CLASSNAME = "styln-hp-briefing-subhead";
  const SECTION_CLASSNAME = "styln-hp-briefing-section";
  const DISTANCE_THRESHOLD = 0.5;
  const localStorageKey = "nyt-styln-headings";
  try {
    const pastItems = getPastItems();
    const headings = document.getElementsByClassName(HEADING_CLASSNAME);
    for (let i = 0; i < headings.length; i += 1) {
      try {
        const headingEl = headings[i];
        const headingId = headingEl.dataset.id;
        const headingText = headingEl.dataset.text;
        const previousHeadingData = pastItems[headingId];
        let previousHeadings;
        if (Array.isArray(previousHeadingData)) {
          previousHeadings = previousHeadingData.flat();
        } else {
          previousHeadings = previousHeadingData.headings.flat();
        }
        const minDistance = previousHeadings.reduce((acc, curr) => {
          const dist = getNormalizedDistance(headingText, curr);
          return Math.min(dist, acc);
        }, 1);
        if (minDistance > DISTANCE_THRESHOLD) {
          headingEl.parentNode.setAttribute("data-isNew", true);
        }
      } catch (e) {
      }
    }
  } catch (e) {
  }
  const liveBlogTTL = 48 * 60 * 60 * 1e3;
  try {
    const headings = document.getElementsByClassName(HEADING_CLASSNAME);
    const pastItems = getPastItems();
    const filteredItems = filterExpiredItems(pastItems);
    Array.from(headings).forEach((heading) => {
      const parentId = heading.dataset.parentSourceId;
      const id = heading.dataset.sourceId;
      const asset = filteredItems[+parentId];
      if (id && asset && asset.posts && !asset.posts.includes(id)) {
        heading.setAttribute("data-isNew", true);
        filteredItems[parentId].posts.push(id);
      }
    });
    setPastItems(filteredItems);
  } catch (e) {
  }
  if (window.dataLayer && window.IntersectionObserver) {
    const el = document.getElementById(CONTAINER_ID);
    const observer = new IntersectionObserver(handleIntersection, {
      threshold: 0.1
    });
    observer.observe(el);
  }
  [0, 100, 500, 1e3, 5e3, 1e4].forEach((ms) => window.setTimeout(sendResizeToApps, ms));
} catch (e) {
}