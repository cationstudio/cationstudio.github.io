/*
 * Order page (layouts/apps/buy.html): fills in what the license page in YouTrack passed (?instance, ?users,
 * ?renew), preselects the smallest tier that covers the users, shows prices from Paddle and opens the Paddle
 * checkout with the facts the license key needs as custom data.
 */
(function () {
  "use strict";

  var form = document.getElementById("order");
  if (!form) {
    return;
  }
  var params = new URLSearchParams(window.location.search);
  var instance = document.getElementById("instance");
  var users = document.getElementById("users");
  var error = document.getElementById("error");
  var tierItems = Array.prototype.slice.call(document.querySelectorAll("#tiers [data-users]"));
  var online = form.dataset.online.trim() === "true";
  var INSTANCE_ID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  var renewId = (params.get("renew") || "").trim();

  instance.value = (params.get("instance") || "").trim();
  users.value = parseInt(params.get("users"), 10) > 0 ? parseInt(params.get("users"), 10) : "";
  if (renewId) {
    document.getElementById("renewal-id").textContent = renewId;
    document.getElementById("renewal").classList.remove("hidden");
  }

  function period() {
    var checked = form.querySelector('input[name="period"]:checked');
    return checked ? checked.value : "year";
  }

  function userCount() {
    var n = parseInt(users.value, 10);
    return n > 0 ? n : 0;
  }

  function showError(text) {
    error.textContent = text || "";
    error.classList.toggle("hidden", !text);
  }

  /* Tiers below the user count and tiers without a price for the period cannot be chosen. */
  function updateTiers() {
    var n = userCount();
    var p = period();
    var fitting = null;
    tierItems.forEach(function (item) {
      var radio = item.querySelector('input[type="radio"]');
      var max = parseInt(item.dataset.users, 10);
      var note = item.querySelector(".tier-note");
      var tooSmall = n > max;
      var priced = Boolean(item.dataset[p]);
      radio.disabled = tooSmall || !priced;
      note.textContent = tooSmall ? "Fewer than your " + n + " users" : priced ? "" : "Only 1 year";
      if (!radio.disabled && !fitting) {
        fitting = radio;
      }
    });
    var checked = form.querySelector('input[name="tier"]:checked');
    if (!checked || checked.disabled) {
      if (checked) {
        checked.checked = false;
      }
      if (fitting) {
        fitting.checked = true;
      }
    }
    var largest = tierItems.length ? parseInt(tierItems[tierItems.length - 1].dataset.users, 10) : 0;
    var tooMany = document.getElementById("too-many");
    if (tooMany) {
      tooMany.classList.toggle("hidden", n <= largest);
    }
    // 1-month licenses may not exist for larger tiers: point to 1 year instead.
    var periodHint = document.getElementById("period-hint");
    if (periodHint) {
      periodHint.classList.toggle("hidden", Boolean(fitting) || n > largest || n === 0);
    }
  }

  function selectedPrice() {
    var checked = form.querySelector('input[name="tier"]:checked');
    if (!checked) {
      return null;
    }
    var item = checked.closest("[data-users]");
    return {priceId: item.dataset[period()], users: parseInt(item.dataset.users, 10)};
  }

  /* Without online payment: the e-mail order carries the same facts. */
  function updateMailOrder() {
    var link = document.getElementById("mail-order");
    if (!link) {
      return;
    }
    var body = [
      "Hello cation.studio,",
      "",
      "we would like to order a license for Article Review.",
      "",
      "Instance ID: " + (instance.value.trim() || "(YouTrack before 2026.3, license name: …)"),
      "Users: " + (userCount() || "…"),
      renewId ? "Renewal of license: " + renewId : "",
      "Company and billing address: …",
      "VAT ID (EU businesses): …",
    ].filter(function (line, i, all) {
      return line !== "" || all[i - 1] !== "";
    });
    link.href =
      "mailto:support@cation.studio?subject=" +
      encodeURIComponent("Article Review license") +
      "&body=" +
      encodeURIComponent(body.join("\n"));
  }

  function onChange() {
    showError("");
    updateTiers();
    updateMailOrder();
  }

  users.addEventListener("input", onChange);
  instance.addEventListener("input", onChange);
  Array.prototype.forEach.call(form.querySelectorAll('input[name="period"]'), function (radio) {
    radio.addEventListener("change", function () {
      onChange();
      showPrices();
    });
  });
  onChange();

  if (!online) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
    });
    return;
  }

  /* Paddle */
  if (!window.Paddle) {
    showError("The payment service could not be loaded. Please reload the page or write to support@cation.studio.");
    return;
  }
  if (form.dataset.env === "sandbox") {
    window.Paddle.Environment.set("sandbox");
  }
  window.Paddle.Initialize({
    token: form.dataset.token,
    eventCallback: function (event) {
      if (event.name === "checkout.completed") {
        form.classList.add("hidden");
        var thanks = document.getElementById("thanks");
        thanks.classList.remove("hidden");
        thanks.focus();
      }
    },
  });

  /* Prices (without tax) from Paddle, so they always match the checkout. */
  function showPrices() {
    var p = period();
    var items = tierItems
      .filter(function (item) {
        return item.dataset[p];
      })
      .map(function (item) {
        return {priceId: item.dataset[p], quantity: 1};
      });
    tierItems.forEach(function (item) {
      item.querySelector(".tier-price").textContent = "";
    });
    window.Paddle.PricePreview({items: items})
      .then(function (result) {
        result.data.details.lineItems.forEach(function (line) {
          var item = tierItems.find(function (i) {
            return i.dataset[p] === line.price.id;
          });
          if (item) {
            item.querySelector(".tier-price").textContent =
              line.formattedTotals.subtotal + (p === "month" ? " for 1 month" : " for 1 year");
          }
        });
      })
      .catch(function () {
        /* The checkout shows the price as well; nothing to block here. */
      });
  }
  showPrices();

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var id = instance.value.trim();
    if (id && !INSTANCE_ID.test(id)) {
      showError("The instance ID looks like 70bebed5-8660-46be-b471-fb0d8aed5385. Please copy it from YouTrack.");
      instance.focus();
      return;
    }
    if (!userCount()) {
      showError("Please enter the number of users of your YouTrack instance.");
      users.focus();
      return;
    }
    var price = selectedPrice();
    if (!price || !price.priceId) {
      showError("Please choose a license that covers your users.");
      return;
    }
    var dark = document.documentElement.classList.contains("dark");
    window.Paddle.Checkout.open({
      items: [{priceId: price.priceId, quantity: 1}],
      customData: {
        app: form.dataset.app,
        instanceId: id || null,
        users: userCount(),
        tierUsers: price.users,
        period: period(),
        renewLicenseId: renewId || null,
      },
      settings: {displayMode: "overlay", theme: dark ? "dark" : "light", locale: "en"},
    });
  });
})();
