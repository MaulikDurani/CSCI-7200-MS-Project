var NYTD = NYTD || {};
  NYTD.PageViewId = {};
  NYTD.PageViewId.update = function() {
    NYTD.PageViewId.current = 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
      const r = (Math.random() * 16) | 0;
      const v = c === 'x' ? r : (r & 0x3) | 0x8;
      return v.toString(16);
    });
    return NYTD.PageViewId.current;
  };
  NYTD.PageViewId.update();