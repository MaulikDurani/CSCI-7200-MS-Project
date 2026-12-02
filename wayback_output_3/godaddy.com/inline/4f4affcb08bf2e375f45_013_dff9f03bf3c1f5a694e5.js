/* input(76,36-37): run-time error JS1004: Expected ';': )
input(76,36-37): run-time error JS1195: Expected expression: )
input(76,36-37): run-time error JS1004: Expected ';': ) */
(function () {
  // more links setup
  const cmsNav = document.querySelector(".cms-nav");
  const morelnk = cmsNav.querySelector(".cms-nav .morelnk");
  const moreItemContainer = cmsNav.querySelector(".cms-nav .content");
  const menuLinkStates = [];
  const moreItems = {};
  let moreItemCounter = 0;
  let moreState = 0;
  let initalY;
  let init = false;
  const appendElements = () => {
    let ele;
    for (let i = menuLinkStates.length - 1; i >= 0; i--) {
      if (
        menuLinkStates[i].display == 0 &&
        moreItems[menuLinkStates[i].id] == undefined
      ) {
        moreItems[menuLinkStates[i].id] = 1;
        ele = document.getElementById(menuLinkStates[i].id);
        const newNode = ele.parentElement.cloneNode(true);
        addUniqueId(newNode);
        moreItemContainer.prepend(newNode);
        ele.parentElement.classList.add("hide");

        // Toggle more class on associated child panel
        const subnavPanel = document.getElementById(
          `subnav-${ele.parentElement.getAttribute("data-subnav")}`
        );
        subnavPanel?.classList.add("more");
        moreItemCounter++;
      } else if (
        moreItems[menuLinkStates[i].id] &&
        menuLinkStates[i].display == 1
      ) {
        ele = moreItemContainer.querySelector(`#x${menuLinkStates[i].id}`);
        ele.parentElement.remove();
        ele = document.getElementById(menuLinkStates[i].id);
        ele.parentElement.classList.remove("hide");

        // Toggle more class on associated child panel
        const subnavPanel = document.getElementById(
          `subnav-${ele.parentElement.getAttribute("data-subnav")}`
        );
        subnavPanel.classList.remove("more");

        moreItemCounter--;
        delete moreItems[menuLinkStates[i].id];
        insertMoreItemBefore(ele.parentElement.nextElementSibling);
      }
    }

    // morelnk.style.display = moreItemCounter > 0 ? null : "none";
    moreItemCounter == 0
      ? morelnk.classList.add("hide")
      : morelnk.classList.remove("hide");
    if (moreState == 0 && moreItemCounter > 0) {
      const item = menuLinkStates.find((e) => {
        return e.display == 0;
      });
      if (item) {
        insertMoreItemBefore(document.getElementById(item.id).parentElement);
      }
    }
  };

  const addUniqueId = (node) => {
    if(node.id) {
      node.id = `x${Math.floor(Math.random() * 100)}${node.id}`;
    }

    if(node.childElementCount === 0) {
      return;
    }

    for (childNode of node.children) {
      addUniqueId(childNode);
    }
  }

  const insertMoreItemBefore = (ele) => {
    if (ele) {
      cmsNav.insertBefore(morelnk, ele);
      //since we need to calculate offsetop prop of more item, we use rAF to avoid force sync reflow (perf impact)
      //and reduce scope of reflow.
      window.requestAnimationFrame(() => {
        if (!initalY) {
          initalY = cmsNav.querySelector(".cms-nav .fmenu")?.offsetTop;
        }
        if (morelnk.offsetTop > initalY) {
          if (ele.previousElementSibling?.classList.contains("morelnk")) {
            ele = ele.previousElementSibling;
          }
          insertMoreItemBefore(ele.previousElementSibling);
        }
      });
    }
  };

  const obsrFn = (observedElements) => {
    observedElements.forEach(({ target: { id }, intersectionRatio }) => {
      if (!init && id !== "") {
        menuLinkStates.push({
          id: id,
          display: intersectionRatio,
        });
      } else {
        let item = menuLinkStates.find((e) => {
          return e.id === id;
        });
        if (item) {
          item.display = intersectionRatio;
        }
      }

      if (id == "") {
        moreState = intersectionRatio;
      }
    });
    init = true;
    appendElements();
  };

  const iO = new IntersectionObserver(obsrFn, {
    threshold: [1],
    root: cmsNav,
  });

  const elements = document.querySelectorAll(".cms-nav > .fmenu > button");
  elements.forEach((elem) => {
    iO.observe(elem);
  });
})();

(function () {
  window.addEventListener("load", () => {
    // hamburger menu setup
    const flyoutBtn = document.querySelector(
      ".cmsmega-nav .product-flyout-btn"
    );
    const flyoutClose = document.querySelector(".flyout-menu-wrap .close");
    const flyoutWrap = document.querySelector(".flyout-menu-wrap");
    const backButtons = document.querySelectorAll(".tray-dropdown-back");
    const flyOutPanelBkg = document.querySelector(".flyout-panel-bkg");
    const htmlContainer = document.querySelector("html");
    // cms nav setup
    const cmsNav = document.querySelector(".cms-nav");
    const mainMenuItems = document.querySelectorAll(".cms-nav > .menu");

    // a11y keycode setup
    const keyCodes = {
      TAB: "Tab",
      ENTER: "Enter",
      ESC: "Escape",
      SPACE: " ",
      LEFT: "ArrowLeft",
      UP: "ArrowUp",
      RIGHT: "ArrowRight",
      DOWN: "ArrowDown",
    };

    // util methods
    const hideAllMenu = () => {
      cmsNav.classList.remove("open");
      hideMoreMenu();
      mainMenuItems.forEach((link) => {
        link.classList.remove("expanded");
        link.querySelector("button").setAttribute("aria-expanded", "false");
      });

      document.querySelectorAll("[data-subnav]").forEach((nav) => {
        let attr = nav.getAttribute("data-subnav");
        let dropDownPanelContent = document.querySelector(
          `[data-subnav-content=${attr}]`
        );
        dropDownPanelContent.querySelectorAll("ul").forEach((insideNav) => {
          insideNav.setAttribute("aria-hidden", "true");
          insideNav.setAttribute("aria-expanded", "false");
        });
      });
    };

    const hideMoreMenu = () => {
      const moreLinks = [...document.querySelectorAll(".morelnk .fmenu")];
      moreLinks.forEach((link) => {
        link.classList.remove("expanded");
      });
    };

    const showHamburgerMenu = () => {
      flyoutWrap.classList.add("open");
      flyOutPanelBkg.classList.add("open");
      htmlContainer.classList.add("product-flyout-open");
      flyoutClose.focus();
    };

    const hideHamburgerMenu = () => {
      hideAllMenu();
      htmlContainer.classList.remove("product-flyout-open");
      flyOutPanelBkg.classList.remove("open");
      flyoutWrap.classList.remove("open");
    };

    const hideHamBurgerSubMenu = (target) => {
      cmsNav.classList.remove("open");
      const attr = target.getAttribute("data-subnav-back");
      const dropDownPanelContent = document.querySelector(
        `[data-subnav-content=${attr}]`
      );
      target.closest(".fmenu").classList.remove("expanded");
      target.closest(".fmenu").querySelector("button").setAttribute("aria-expanded", "false");
      dropDownPanelContent.querySelectorAll("ul").forEach((insideNav) => {
        insideNav.setAttribute("aria-hidden", "false");
        insideNav.setAttribute("aria-expanded", "true");
      });
    };

    const showMoreMenu = (target) => {
      const moreLinks = [...target.querySelectorAll(".fmenu")];
      moreLinks.forEach((mLink) => {
        mLink.addEventListener("click", (e) => {
          hideMoreMenu();
          e.currentTarget.classList.add("expanded");
        });

        mLink.addEventListener("keydown", (e) => {
          const { key } = e;
          if (key == keyCodes.ENTER || key == keyCodes.DOWN) {
            hideMoreMenu();
            e.currentTarget.classList.add("expanded");
            e.preventDefault();
          } else if (key == keyCodes.RIGHT || key == keyCodes.LEFT) {
            swapMoreMenuFocus(e, moreLinks);
          } else if (key == keyCodes.ESC) {
            hideAllMenu();
          } else if (key == keyCodes.UP) {
            hideMoreMenu();
          }
        });
      });
    };

    const showSubMenu = (target) => {
      hideAllMenu();
      lazyLoadImages();
      cmsNav.classList.add("open");
      target.classList.add("expanded");
      target.querySelector("button").setAttribute("aria-expanded", "true");
      if (target.classList.contains("morelnk")) {
        showMoreMenu(target);
      } else {
        const attr = target.getAttribute("data-subnav");
        const dropDownPanelContent = document.querySelector(
          `[data-subnav-content=${attr}]`
        );
        dropDownPanelContent.querySelectorAll("ul").forEach((insideNav) => {
          insideNav.setAttribute("aria-hidden", "false");
          insideNav.setAttribute("aria-expanded", "true");
        });

        dropDownPanelContent.querySelectorAll("a")
        .forEach((item, index, listObj) => {
          item.addEventListener("keydown", (e) => {
            swapSubMenuFocus(e, index, listObj);
          });
        });
      }
    };

    const swapSubMenuFocus = ({ key }, linkIndex, subMenuLinks) => {
      if (key === keyCodes.UP || key === keyCodes.DOWN) {
        const submenuLength = subMenuLinks.length - 1;
        if (key === keyCodes.DOWN) {
          linkIndex++;
          if (linkIndex > submenuLength) {
            linkIndex = 0;
          }
        } else if (key === keyCodes.UP) {
          linkIndex--;
          if (linkIndex < 0) {
            linkIndex = submenuLength;
          }
        }
        Array.from(subMenuLinks)[linkIndex].focus();
      } else if (key == keyCodes.ESC) {
        hideAllMenu();
      }
    };

    const swapMoreMenuFocus = (e, moreLinks) => {
      const { key } = e;
      let target;
      let index = moreLinks.indexOf(e.currentTarget);
      if (key == keyCodes.RIGHT) {
        e.preventDefault();
        index++;
      } else if (key == keyCodes.LEFT) {
        e.preventDefault();
        index--;
      }
      if (index > moreLinks.length - 1) {
        index = 0;
      }
      if (index < 0) {
        index = moreLinks.length - 1;
      }
      target = moreLinks[index];
      target.firstElementChild.focus();
    };

    const swapMainMenuFocus = (state, current, allMenuArray) => {
      let target;
      const activeMenuArray = Array.from(allMenuArray).filter(
        (item) => !item.classList.contains("hide")
      );
      const index = activeMenuArray.indexOf(current);
      const firstMenuItem = activeMenuArray[0];
      const lastMenuItem = activeMenuArray[activeMenuArray.length - 1];
      if (state === "prev") {
        target =
          current === firstMenuItem ? lastMenuItem : activeMenuArray[index - 1];
      } else {
        target =
          current === lastMenuItem ? firstMenuItem : activeMenuArray[index + 1];
      }
      target.firstElementChild.focus();
    };

    // event listeners
    // desktop menu

    mainMenuItems.forEach((link) => {
      link.addEventListener("click", (e) => {
        // capture clicks on button and menu to toggle menu
        if (
          e.target.classList.contains("expanded") ||
          e.target.parentElement.classList.contains("expanded")
        ) {
          hideAllMenu();
        } else {
          showSubMenu(e.currentTarget);
        }
      },true);

      link.addEventListener("keydown", (e) => {
        const { key } = e;
        if (key == keyCodes.DOWN) {
          e.preventDefault();
          showSubMenu(e.currentTarget);
        } else if (key == keyCodes.RIGHT) {
          e.preventDefault();
          swapMainMenuFocus("next", e.currentTarget, [...mainMenuItems]);
        } else if (key == keyCodes.LEFT) {
          e.preventDefault();
          swapMainMenuFocus("prev", e.currentTarget, [...mainMenuItems]);
        }
      });
    });

    // hamburger menu
    flyoutBtn.addEventListener("click", (e) => {
      showHamburgerMenu();
      e.stopPropagation();
    });

    flyoutClose.addEventListener("click", (e) => {
      hideHamburgerMenu();
      e.stopPropagation();
    });

    backButtons.forEach((back) => {
      back.addEventListener("click", (e) => {
        hideHamBurgerSubMenu(e.target);
        e.stopPropagation();
      });
    });

    // document/window listeners
    document.addEventListener("click", (e) => {
      if (!e.target.closest(".cms-nav")) {
        hideAllMenu();
      }
    });

    document.addEventListener("keydown", ({ key }) => {
      if (key === "Escape" && cmsNav.classList.contains("open")) {
        hideAllMenu();
      }
    });

    window.addEventListener("resize", hideHamburgerMenu);
  });
})();