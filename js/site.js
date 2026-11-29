/* The L Station ChopHouse concept. No framework, no build step.
   Everything a non-developer may need to edit lives in SITE below. */
(function () {
  'use strict';

  /* ------------------------------------------------------------------
     SITE: edit hours, links, minimums and menus here.
     Facts were checked against thelstation.com, the SevenRooms page and
     the private dining form on November 26, 2026.
  ------------------------------------------------------------------ */
  var SITE = {
    name: 'The L Station ChopHouse',
    timeZone: 'America/Chicago',
    links: {
      // SevenRooms accepts ?date=YYYY-MM-DD&party_size=N on this address.
      reserve: 'https://www.sevenrooms.com/explore/thelstationchophouse/reservations/create/search/'
    },
    // days use 0 = Sunday ... 6 = Saturday
    hours: [
      { label: 'Wednesday', days: [3], text: '4 PM to 11 PM' },
      { label: 'Thursday to Saturday', days: [4, 5, 6], text: '4 PM to 11 PM' },
      { label: 'Sunday brunch', days: [0], text: '11 AM to 3 PM' },
      { label: 'Sunday dinner', days: [0], text: '4 PM to 9 PM' }
    ],
    maxOnlineParty: 8,
    privateDining: {
      seats: 40,
      minimums: [
        { label: 'Wednesday, Thursday and Sunday dinner', days: [3, 4, 0], meal: 'dinner',
          tiers: [{ min: 1, max: 20, amount: 2000 }, { min: 21, max: 40, amount: 2500 }] },
        { label: 'Sunday brunch', days: [0], meal: 'brunch',
          tiers: [{ min: 1, max: 20, amount: 1500 }] },
        { label: 'Friday and Saturday', days: [5, 6], meal: 'dinner',
          tiers: [{ min: 10, max: 20, amount: 2500 }, { min: 21, max: 40, amount: 3000 }] }
      ]
    },
    menus: {
      dinner: {
        label: 'Dinner',
        sections: [
          { title: 'Starters', items: [
            { n: 'Caviar & Beignets', d: '2 Fried Beignets, Calvisius Caviar Fondue, Chives and Powdered Sugar', p: 40 },
            { n: 'Cheddar Biscuits', p: 10 },
            { n: 'Jumbo Lump Crab Cake', d: 'Spicy Southern Hollandaise, Petite Salad', p: 30 },
            { n: 'Crispy Shrimp & Calamari', d: 'Lightly Fried Shrimp and Rhode Island Calamari, Served with Honey-Hot Glaze and Comeback Sauce', p: 22 },
            { n: 'Slow Roasted Lamb Sliders', d: 'Garlic Aioli, Caramelized Onions, Chimichurri, Toasted Bun', p: 26 },
            { n: 'Salmon Bites', d: 'House Seasoned, Crispy Fried Scottish Salmon, Hot Honey Glaze, Comeback Sauce', p: 24 },
            { n: 'Shrimp Scampi', d: 'Herb Marinated Jumbo Shrimp, Cajun Butter, Charred Tomatoes, Garlic Bread', p: 25 },
            { n: 'Turkey Meatball', d: 'Spicy Smothered Gravy, Smashed Potatoes', p: 21 },
            { n: 'Gumbo', d: 'Classic Chicken, Andouille and Shrimp Gumbo, Traditionally Garnished with Potato Salad', subs: [['Cup', 9], ['Bowl', 16]] },
            { n: 'Crab Bisque', d: 'Blue Crab Salad, Cognac, Green Onion', subs: [['Cup', 9], ['Bowl', 16]] },
            { n: 'Fried Green Tomatoes', d: 'Cornmeal Breaded, Lump Crab Salad, Charred Corn Relish, Comeback Sauce', p: 25 },
            { n: 'Caesar Salad', d: 'Romaine Hearts, Aged Parmesan, Herb Croutons, Cherry Tomatoes, Classic Dressing', p: 16 }
          ] },
          { title: 'Seafood & Oysters', items: [
            { n: 'Raw Oysters', d: 'Choice of Daily Selection of East or West Coast Oysters. Garnished with House Cocktail Sauce, Mignonette, Grilled Lemon', subs: [['Half dozen', 25], ['Dozen', 45]] },
            { n: 'Grilled East Coast Oysters', d: 'Half dozen 25, dozen 45. Styles as listed:', subs: [
              ['New Orleans: Spicy Cajun Butter, Bacon', 5],
              ['Savannah: Garlic-Herb Butter, House Cheese Blend', 5],
              ['Rockefeller: Creamed Spinach, Bacon, Cheese', 7],
              ['Loaded: Crawfish, Scallops, Garlic-Herb Butter, Cheese, Chives', 12],
              ['ChopHouse: Crawfish, Scallops, Cajun Butter, Creamed Spinach, Cheese', 18]
            ] },
            { n: 'The Seafood Tower', d: 'Choice of Herb Butter or Cajun Butter. Half Pound Golden King Crab, 5 Shrimp, 6 Oysters Rockefeller, 1 Canadian Lobster Tail, 4 Scallops, Mussels, Clams, Cocktail Sauce, Creole Mustard Aioli, Garlic Bread', p: 175 }
          ] },
          { title: 'Entrees', items: [
            { n: 'Whole Roasted Branzino', d: 'Beurre Blanc, Petite Salad, Grilled Lemon', p: 56 },
            { n: 'Short Ribs', d: 'Slow Roasted Angus Short Rib, Bourbon Pan Gravy, Mashed Potatoes, Veggies', p: 50 },
            { n: 'Brick Chicken', d: '24 Hour Brined Half Roasted Amish Chicken, Roasted Vegetables, Lemon Chicken-Caper Jus', p: 32 },
            { n: 'Salmon Rockefeller', d: 'Blackened Scottish Salmon, Creamed Spinach, Charred Tomato Relish, Lemon Beurre Blanc', p: 48 },
            { n: 'Cajun Pasta', d: 'Cajun Alfredo Sauce, Fettuccini, Spinach. Add on:', p: 30, subs: [
              ['Grilled Chicken', 10], ['Grilled Shrimp', 18], ['8oz Ribeye', 20], ['Jumbo Crabmeat', 15], ['Blackened Salmon', 20], ['Lobster Meat', 18]
            ] },
            { n: 'Lobster Roll', d: 'Lobster Claw and Knuckle Meat Served Hot Manhattan Style or Cold New England Style on Classic New England Hot Dog Bun', p: 42 },
            { n: 'Smashed Burger', d: 'Two Smashed Prime Angus Patties, Cheddar, Dill Pickles, Caramelized Onions, L Sauce, Brioche with Fries', p: 30 }
          ] },
          { title: 'Steaks & Chops', items: [
            { n: 'Steak Frites', d: 'Grilled Butcher\'s Cut Steak, Hand-Cut Fries. Choice of Chimichurri or Red Wine Sauce', p: 50 },
            { n: 'Filet Mignon', d: 'Center-cut 8 oz Filet, Melts in Your Mouth Texture', p: 62 },
            { n: 'New York Strip', d: '14 oz Strip Steak, Real Beef Flavor and Marbling', p: 70 },
            { n: 'Ribeye', d: '22 oz Cowboy Cut, Bone-in', p: 82 },
            { n: 'Jerk Porterhouse', d: '24 oz Jerk Porterhouse', p: 125 },
            { n: 'Tomahawk', d: 'ChopHouse\'s Signature 34 oz, Long Bone Ribeye', p: 225 },
            { n: 'Lamb Chops', d: 'Australian Lamb in L Station Signature Marinade', p: 62 },
            { n: 'Pork Chops', d: 'Apple Cider Brined Hand Cut Chop, Cajun Rub', p: 42 }
          ] },
          { title: 'Complements', items: [
            { n: 'Grilled Jumbo Shrimp', p: 18 },
            { n: '10oz Grilled Lobster Tail', p: 50 },
            { n: 'Lump Crab Oscar', p: 25 },
            { n: 'Bordelaise Sauce', p: 8 },
            { n: 'Green Peppercorn Sauce', p: 8 },
            { n: 'Mushroom Gravy', p: 8 },
            { n: 'Garlic-Herb Butter', p: 8 },
            { n: 'Mint Chimichurri', p: 8 }
          ] },
          { title: 'Starches', items: [
            { n: 'Mashed Potatoes', p: 15 },
            { n: 'Mac & Cheese', p: 18 },
            { n: 'Lobster Mac & Cheese', p: 30 },
            { n: 'Sweet Potatoes', p: 15 },
            { n: 'Truffle Fries', p: 12 }
          ] },
          { title: 'Vegetables', items: [
            { n: 'Sautéed Broccolini', p: 15 },
            { n: 'Crispy Brussel Sprouts', p: 15 },
            { n: 'Creamed Spinach', p: 15 },
            { n: 'Collard Greens', p: 15 }
          ] }
        ]
      },
      brunch: {
        label: 'Sunday brunch',
        note: 'Sundays, 11 AM to 3 PM.',
        sections: [
          { title: '$55 Buffet', note: 'All you can eat, per person.', plain: [
            'Scrambled Eggs', 'Scrambled Eggs with Cheese', 'Turkey Bacon', 'Turkey Sausage', 'Breakfast Potatoes',
            'White Cheddar Grits', 'Waffles', 'Turkey Meatballs', 'Braised Short Ribs', 'Collard Greens',
            'Chicken Wings', 'French Toast', 'Salmon Bites', 'Shrimp Scampi', 'Fresh Fruit', 'Caesar Salad'
          ] },
          { title: 'Bottomless', items: [
            { n: 'Mimosa', p: 35 },
            { n: 'Hugo Spritz', p: 35 }
          ] },
          { title: 'Brunch plates', items: [
            { n: 'Berry French Toast', d: 'Cinnamon-Vanilla Royal, Texas Toast, Berry-Cream Cheese, Fresh Berries, Whipped Cream, Caramel', p: 21 },
            { n: 'Lychee French Toast', d: 'Cinnamon Royal, Texas Toast, Lychee Syrup, Whipped Cream, Caramel Sauce, Fresh Berries, Vanilla Gelato', p: 21 },
            { n: 'Chicken & Waffles', d: '6 Crispy Jumbo Chicken Wings (choice of Hot-honey or plain), Buttermilk Waffle, Maple Syrup, Hot Honey, Strawberry Butter and Butter', p: 26 },
            { n: 'Lamb Chops & Eggs', d: '4 Marinated Griddled Lamb Chops, Mint Chimichurri, Two Eggs Your Way, Breakfast Potatoes', p: 56 },
            { n: 'Tomahawk & Eggs', d: '36 oz Grilled Tomahawk Steak, 4 Eggs Your Way, Breakfast Potatoes, Trio of Sauces: Spicy Southern Hollandaise, Peppercorn Sauce and Chimichurri', p: 225 },
            { n: 'Lobster Roll', d: 'Lobster Claw and Knuckle Meat Served Hot Manhattan Style or Cold New England Style on Classic New England Hot Dog Bun', p: 42 }
          ] }
        ]
      }
    }
  };

  var ROUTES = ['home', 'menu', 'brunch', 'reserve', 'private', 'story', 'visit', 'admin'];
  var INBOX_KEY = 'lsc_demo_inbox';
  var DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  /* ---------- small helpers ---------- */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }
  function money(n) { return '$' + Number(n).toLocaleString('en-US'); }
  function slug(s) { return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }

  /* localStorage can be blocked. Fall back to memory so the page still works. */
  var memory = {};
  var store = {
    get: function (key) {
      try { var raw = window.localStorage.getItem(key); return raw ? JSON.parse(raw) : (memory[key] || null); }
      catch (e) { return memory[key] || null; }
    },
    set: function (key, value) {
      memory[key] = value;
      try { window.localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* keep in memory */ }
    }
  };

  /* Today in Chicago, as YYYY-MM-DD and weekday number. */
  function chicagoToday() {
    var parts = { y: 0, m: 0, d: 0 };
    try {
      var fmt = new Intl.DateTimeFormat('en-US', { timeZone: SITE.timeZone, year: 'numeric', month: '2-digit', day: '2-digit' });
      fmt.formatToParts(new Date()).forEach(function (p) {
        if (p.type === 'year') parts.y = +p.value;
        if (p.type === 'month') parts.m = +p.value;
        if (p.type === 'day') parts.d = +p.value;
      });
    } catch (e) {
      var now = new Date(); parts = { y: now.getFullYear(), m: now.getMonth() + 1, d: now.getDate() };
    }
    var iso = parts.y + '-' + String(parts.m).padStart(2, '0') + '-' + String(parts.d).padStart(2, '0');
    return { iso: iso, dow: new Date(parts.y, parts.m - 1, parts.d).getDay() };
  }
  function parseISO(iso) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || '');
    return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null;
  }
  function niceDate(iso) {
    var d = parseISO(iso);
    return d ? d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }) : '';
  }

  /* ---------- hours ---------- */
  function renderHours() {
    var today = chicagoToday().dow;
    $all('[data-hours] tbody').forEach(function (body) {
      body.textContent = '';
      SITE.hours.forEach(function (row) {
        var tr = el('tr');
        if (row.days.indexOf(today) !== -1) tr.className = 'today';
        var th = el('th', null, row.label); th.scope = 'row';
        tr.appendChild(th);
        tr.appendChild(el('td', null, row.text));
        body.appendChild(tr);
      });
    });
  }
  function hoursFor(dow) {
    return SITE.hours.filter(function (row) { return row.days.indexOf(dow) !== -1; });
  }

  /* ---------- menus ---------- */
  function renderItem(item) {
    var wrap = el('div', 'item');
    var top = el('div', 'item-top');
    top.appendChild(el('span', 'item-name', item.n));
    if (item.p !== undefined) {
      top.appendChild(el('span', 'item-lead'));
      top.appendChild(el('span', 'item-price', money(item.p)));
    }
    wrap.appendChild(top);
    if (item.d) wrap.appendChild(el('p', 'item-desc', item.d));
    (item.subs || []).forEach(function (sub) {
      var row = el('div', 'item-sub');
      row.appendChild(el('span', 'item-name', sub[0]));
      row.appendChild(el('span', 'item-lead'));
      row.appendChild(el('span', 'item-price', money(sub[1])));
      wrap.appendChild(row);
    });
    return wrap;
  }
  function renderSection(section) {
    var sec = el('section', 'menu-sec');
    sec.id = 'sec-' + slug(section.title);
    sec.appendChild(el('h3', null, section.title));
    if (section.note) sec.appendChild(el('p', null, section.note));
    if (section.plain) {
      var ul = el('ul', 'plain-list');
      section.plain.forEach(function (name) { ul.appendChild(el('li', null, name)); });
      sec.appendChild(ul);
    }
    if (section.items) {
      var list = el('div', 'menu-list');
      section.items.forEach(function (item) { list.appendChild(renderItem(item)); });
      sec.appendChild(list);
    }
    return sec;
  }
  var currentMenu = 'dinner';
  function renderMenu(key) {
    var menu = SITE.menus[key] || SITE.menus.dinner;
    currentMenu = SITE.menus[key] ? key : 'dinner';
    var root = $('#menu-root');
    var chips = $('#menu-chips');
    if (!root) return;
    root.textContent = '';
    chips.textContent = '';
    root.setAttribute('aria-labelledby', 'tab-' + currentMenu);
    if (menu.note) root.appendChild(el('p', 'lede ital', menu.note));
    var cols = el('div', 'menu-cols');
    menu.sections.forEach(function (section) {
      var sec = renderSection(section);
      cols.appendChild(sec);
      var chip = el('button', 'chip', section.title);
      chip.type = 'button';
      chip.addEventListener('click', function () {
        sec.scrollIntoView({ block: 'start' });
        var heading = sec.querySelector('h3');
        heading.tabIndex = -1; heading.focus({ preventScroll: true });
      });
      chips.appendChild(chip);
    });
    root.appendChild(cols);
    $all('[data-menu-tab]').forEach(function (tab) {
      var on = tab.getAttribute('data-menu-tab') === currentMenu;
      tab.setAttribute('aria-selected', on ? 'true' : 'false');
      tab.tabIndex = on ? 0 : -1;
    });
  }
  function renderMenuExcerpts() {
    $all('[data-menu-section]').forEach(function (box) {
      var title = box.getAttribute('data-menu-section');
      var found = SITE.menus.dinner.sections.filter(function (s) { return s.title === title; })[0];
      if (!found) return;
      box.textContent = '';
      found.items.forEach(function (item) { box.appendChild(renderItem(item)); });
    });
  }
  function bindMenuTabs() {
    var tabs = $all('[data-menu-tab]');
    tabs.forEach(function (tab, i) {
      tab.addEventListener('click', function () {
        location.hash = '#/' + (tab.getAttribute('data-menu-tab') === 'brunch' ? 'brunch' : 'menu');
      });
      tab.addEventListener('keydown', function (e) {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        var next = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
        next.focus(); next.click();
      });
    });
  }

  /* ---------- reserve: hand off to SevenRooms with party and date ---------- */
  function bindReserve() {
    var today = chicagoToday().iso;
    $all('[data-reserve]').forEach(function (form) {
      var size = $('[data-reserve-size]', form);
      var date = $('[data-reserve-date]', form);
      var go = $('[data-reserve-go]', form);
      var note = $('[data-reserve-note]', form);
      for (var n = 1; n <= SITE.maxOnlineParty; n++) {
        var opt = el('option', null, n === 1 ? '1 guest' : n + ' guests');
        opt.value = String(n);
        if (n === 2) opt.selected = true;
        size.appendChild(opt);
      }
      date.min = today;
      date.value = today;
      function update() {
        var iso = date.value || today;
        go.href = SITE.links.reserve + '?date=' + encodeURIComponent(iso) + '&party_size=' + encodeURIComponent(size.value);
        var d = parseISO(iso);
        if (!d) return;
        var rows = hoursFor(d.getDay());
        var day = DAY_NAMES[d.getDay()];
        if (rows.length) {
          var bits = rows.map(function (r) {
            return (r.label.indexOf('Sunday') === 0 ? r.label.replace('Sunday ', '') + ' ' : '') + r.text;
          });
          note.textContent = day + ' regular hours: ' + bits.join(', ') + '. Holidays can differ. Open times and confirmation are on SevenRooms.';
        } else {
          note.textContent = 'No regular hours are published for ' + day + '. SevenRooms shows whether tables are open that day.';
        }
      }
      size.addEventListener('change', update);
      date.addEventListener('change', update);
      form.addEventListener('submit', function (e) { e.preventDefault(); });
      update();
    });
  }

  /* ---------- private dining: minimum for a date ---------- */
  function minimumFor(dow, meal, guests) {
    var seats = SITE.privateDining.seats;
    if (guests > seats) return { note: 'The Gold Room seats up to ' + seats + ' guests. Send the inquiry and the events team will talk through options.' };
    var rules = SITE.privateDining.minimums.filter(function (r) {
      return r.days.indexOf(dow) !== -1 && (dow !== 0 || r.meal === meal);
    });
    if (!rules.length) {
      return { note: 'No minimum is listed for ' + DAY_NAMES[dow] + 's. Send the inquiry and the events team will reply about that date.' };
    }
    var rule = rules[0];
    var tier = rule.tiers.filter(function (t) { return guests >= t.min && guests <= t.max; })[0];
    if (!tier) {
      var lo = rule.tiers[0].min, hi = rule.tiers[rule.tiers.length - 1].max;
      return { note: rule.label + ' minimums are listed for ' + lo + ' to ' + hi + ' guests. Send the inquiry and the events team will reply.' };
    }
    return { amount: tier.amount, label: rule.label + ', ' + tier.min + ' to ' + tier.max + ' guests' };
  }
  function renderMinimums() {
    var body = $('#mins-table tbody');
    if (!body) return;
    SITE.privateDining.minimums.forEach(function (rule) {
      rule.tiers.forEach(function (tier, i) {
        var tr = el('tr');
        var th = el('th', null, i === 0 ? rule.label : ''); th.scope = 'row';
        if (i > 0) th.setAttribute('aria-label', rule.label);
        tr.appendChild(th);
        tr.appendChild(el('td', null, tier.min + ' to ' + tier.max));
        tr.appendChild(el('td', 'amt', money(tier.amount)));
        body.appendChild(tr);
      });
    });
  }
  function bindPrivateForm() {
    var form = $('#pd-form');
    if (!form) return;
    var date = $('#pd-date'), guests = $('#pd-guests'), meal = $('#pd-meal'), mealField = $('#pd-meal-field');
    var amt = $('#pd-estimate-amt'), note = $('#pd-estimate-note');
    var today = chicagoToday().iso;
    date.min = today; $('#pd-alt-date').min = today;

    function estimate() {
      var d = parseISO(date.value);
      var g = parseInt(guests.value, 10);
      mealField.hidden = !(d && d.getDay() === 0);
      if (!d || !g || g < 1) {
        amt.textContent = '$1,500 to $3,000';
        note.textContent = 'Enter a date and guest count to see the food and beverage minimum that applies.';
        return '';
      }
      var res = minimumFor(d.getDay(), meal.value, g);
      if (res.amount) {
        amt.textContent = money(res.amount);
        note.textContent = res.label + '. This is a minimum spend for the event, not a per person price.';
        return money(res.amount) + ' (' + res.label + ')';
      }
      amt.textContent = 'Ask us';
      note.textContent = res.note;
      return 'Not listed for this date and party size';
    }
    [date, guests, meal].forEach(function (input) {
      input.addEventListener('input', estimate);
      input.addEventListener('change', estimate);
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = validate(form, {
        'pd-date': function (v) { return !!parseISO(v); },
        'pd-time': function (v) { return !!v; },
        'pd-guests': function (v) { var n = parseInt(v, 10); return n >= 1 && n <= 40; },
        'pd-type': function (v) { return !!v; },
        'pd-name': function (v) { return v.trim().length > 1; },
        'pd-email': function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()); },
        'pd-phone': function (v) { return v.replace(/\D/g, '').length >= 7; }
      });
      if (!ok) return;
      var data = new FormData(form);
      var d = parseISO(date.value);
      addInbox({
        type: 'private',
        fields: [
          ['Name', data.get('name')],
          ['Company', data.get('company')],
          ['Email', data.get('email')],
          ['Phone', data.get('phone')],
          ['Reach by', data.get('contact')],
          ['Event', data.get('type')],
          ['Date', niceDate(data.get('date')) + ' at ' + data.get('time') + (d && d.getDay() === 0 ? ' (' + data.get('meal') + ')' : '')],
          ['Alternate', data.get('altDate') ? niceDate(data.get('altDate')) + (data.get('altTime') ? ' at ' + data.get('altTime') : '') : ''],
          ['Guests', data.get('guests')],
          ['Duration', data.get('duration')],
          ['Minimum', estimate()],
          ['Notes', data.get('notes')]
        ]
      });
      form.reset();
      estimate();
      var done = $('#pd-done'); done.hidden = false; done.focus();
    });
    estimate();
  }

  /* ---------- contact form ---------- */
  function bindContactForm() {
    var form = $('#vc-form');
    if (!form) return;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = validate(form, {
        'vc-name': function (v) { return v.trim().length > 1; },
        'vc-reach': function (v) { return v.trim().length > 5; },
        'vc-msg': function (v) { return v.trim().length > 2; }
      });
      if (!ok) return;
      var data = new FormData(form);
      addInbox({ type: 'message', fields: [['Name', data.get('name')], ['Reach at', data.get('reach')], ['Message', data.get('message')]] });
      form.reset();
      var done = $('#vc-done'); done.hidden = false; done.focus();
    });
  }

  /* Shows the inline error under each field that fails, focuses the first. */
  function validate(form, rules) {
    var first = null;
    Object.keys(rules).forEach(function (id) {
      var input = document.getElementById(id);
      var err = document.getElementById(id + '-err');
      var good = rules[id](input.value || '');
      input.setAttribute('aria-invalid', good ? 'false' : 'true');
      if (err) {
        err.hidden = good;
        if (good) input.removeAttribute('aria-describedby'); else input.setAttribute('aria-describedby', err.id);
      }
      if (!good && !first) first = input;
    });
    if (first) first.focus();
    return !first;
  }

  /* ---------- demo staff inbox ---------- */
  function getInbox() { var list = store.get(INBOX_KEY); return Array.isArray(list) ? list : []; }
  function addInbox(entry) {
    var list = getInbox();
    entry.id = 'm' + Date.now() + Math.floor(Math.random() * 1000);
    entry.at = new Date().toISOString();
    entry.handled = false;
    list.unshift(entry);
    store.set(INBOX_KEY, list);
    renderInbox();
  }
  function renderInbox() {
    var box = $('#inbox-list');
    if (!box) return;
    var list = getInbox();
    box.textContent = '';
    var fresh = list.filter(function (m) { return !m.handled; }).length;
    $('#inbox-count').textContent = fresh + ' new, ' + list.length + ' total';
    if (!list.length) {
      var empty = el('div', 'empty');
      empty.appendChild(el('p', null, 'Nothing here yet. Send the private dining form or the message form, or add a sample inquiry, and it shows up here.'));
      box.appendChild(empty);
      return;
    }
    list.forEach(function (m) {
      var card = el('article', 'msg' + (m.handled ? ' handled' : ''));
      var top = el('div', 'msg-top');
      var tags = el('div', 'btn-row');
      tags.appendChild(el('span', 'tag' + (m.type === 'private' ? ' gold' : ''), m.type === 'private' ? 'Private dining' : 'Message'));
      if (m.sample) tags.appendChild(el('span', 'tag', 'Sample'));
      if (m.handled) tags.appendChild(el('span', 'tag done', 'Handled'));
      top.appendChild(tags);
      var when = new Date(m.at);
      top.appendChild(el('span', 'small soft', 'Received ' + when.toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })));
      card.appendChild(top);
      var dl = el('dl', 'kv');
      (m.fields || []).forEach(function (pair) {
        if (!pair[1]) return;
        dl.appendChild(el('dt', null, pair[0]));
        dl.appendChild(el('dd', null, String(pair[1])));
      });
      card.appendChild(dl);
      var actions = el('div', 'btn-row');
      var toggle = el('button', 'btn btn-ghost btn-sm', m.handled ? 'Mark as new' : 'Mark handled');
      toggle.type = 'button';
      toggle.addEventListener('click', function () {
        var all = getInbox();
        all.forEach(function (x) { if (x.id === m.id) x.handled = !x.handled; });
        store.set(INBOX_KEY, all); renderInbox();
      });
      var del = el('button', 'btn btn-ghost btn-sm', 'Delete');
      del.type = 'button';
      del.addEventListener('click', function () {
        store.set(INBOX_KEY, getInbox().filter(function (x) { return x.id !== m.id; })); renderInbox();
      });
      actions.appendChild(toggle); actions.appendChild(del);
      card.appendChild(actions);
      box.appendChild(card);
    });
  }
  function bindInbox() {
    var sample = $('#inbox-sample');
    if (!sample) return;
    sample.addEventListener('click', function () {
      addInbox({
        type: 'private', sample: true,
        fields: [
          ['Name', 'Sample guest'], ['Email', 'sample@example.com'], ['Phone', '(312) 555-0100'], ['Reach by', 'Text'],
          ['Event', 'Birthday Celebration'], ['Date', 'A Saturday at 7:00 PM'], ['Guests', '24'], ['Duration', '2.5 hours'],
          ['Minimum', '$3,000 (Friday and Saturday, 21 to 40 guests)'], ['Notes', 'Sample entry made with the button above. Not a real inquiry.']
        ]
      });
    });
    var confirmBox = $('#inbox-confirm');
    $('#inbox-clear').addEventListener('click', function () { confirmBox.hidden = false; $('#inbox-clear-no').focus(); });
    $('#inbox-clear-no').addEventListener('click', function () { confirmBox.hidden = true; $('#inbox-clear').focus(); });
    $('#inbox-clear-yes').addEventListener('click', function () {
      store.set(INBOX_KEY, []); confirmBox.hidden = true; renderInbox(); $('#inbox-clear').focus();
    });
  }

  /* ---------- router: #/menu, #/visit and so on. Plain #menu also works. ---------- */
  var shown = null;
  function currentRoute() {
    var name = location.hash.replace(/^#\/?/, '').split(/[/?]/)[0];
    return ROUTES.indexOf(name) !== -1 ? name : 'home';
  }
  function route() {
    var name = currentRoute();
    var pageName = name === 'brunch' ? 'menu' : name;
    if (pageName === 'menu') renderMenu(name === 'brunch' ? 'brunch' : 'dinner');
    if (pageName === 'admin') renderInbox();
    $all('.page').forEach(function (page) { page.hidden = page.getAttribute('data-route') !== pageName; });
    $all('[data-nav]').forEach(function (link) {
      if (link.getAttribute('data-nav') === name) link.setAttribute('aria-current', 'page'); else link.removeAttribute('aria-current');
    });
    var page = $('.page[data-route="' + pageName + '"]');
    var title = page.getAttribute('data-title');
    document.title = (pageName === 'home' ? SITE.name : title + ' | ' + SITE.name) + ' (concept)';
    closeNav();
    if (shown !== null && shown !== pageName) {
      window.scrollTo(0, 0);
      var heading = $('[data-page-heading]', page);
      if (heading) heading.focus({ preventScroll: true }); else $('#main').focus({ preventScroll: true });
    }
    shown = pageName;
  }

  /* ---------- header menu on phones ---------- */
  var navToggle = $('#nav-toggle'), nav = $('#site-nav');
  function closeNav() { nav.classList.remove('open'); navToggle.setAttribute('aria-expanded', 'false'); }
  function bindNav() {
    navToggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) closeNav(); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('open')) { closeNav(); navToggle.focus(); }
    });
    var skip = $('[data-skip]');
    skip.addEventListener('click', function (e) { e.preventDefault(); $('#main').focus(); });
  }

  /* ---------- About this concept panel ---------- */
  function bindConcept() {
    var dialog = $('#concept');
    if (!dialog) return;
    var tabs = $all('[role="tab"]', dialog);
    function pick(tab) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute('aria-selected', on ? 'true' : 'false');
        t.tabIndex = on ? 0 : -1;
        document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
      });
      dialog.scrollTop = 0;
    }
    tabs.forEach(function (tab, i) {
      tab.addEventListener('click', function () { pick(tab); });
      tab.addEventListener('keydown', function (e) {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        var next = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
        next.focus(); pick(next);
      });
    });
    $all('[data-concept-open]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (typeof dialog.showModal === 'function') dialog.showModal(); else dialog.setAttribute('open', '');
      });
    });
    $all('[data-concept-close]', dialog).forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (typeof dialog.close === 'function') dialog.close(); else dialog.removeAttribute('open');
      });
    });
    dialog.addEventListener('click', function (e) { if (e.target === dialog && typeof dialog.close === 'function') dialog.close(); });
  }

  /* ---------- start ---------- */
  renderHours();
  renderMenuExcerpts();
  renderMinimums();
  bindMenuTabs();
  bindReserve();
  bindPrivateForm();
  bindContactForm();
  bindInbox();
  bindNav();
  bindConcept();
  window.addEventListener('hashchange', route);
  route();
})();
