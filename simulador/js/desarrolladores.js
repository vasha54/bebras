/* Team and credits page. Reads window.BEBRAS_TEAM (defined by
   data/desarrolladores.js, loaded with a script tag) and renders one
   accessible card per person. All user data is inserted with text nodes. */
(function () {
  "use strict";
  var FALLBACK_AVATAR = "assets/avatares/avatar-generic.svg";
  var root = document.getElementById("equipo-app");
  if (!root) {
    return;
  }

  function h(tag, className, text) {
    var node = document.createElement(tag);
    if (className) {
      node.className = className;
    }
    if (text !== undefined && text !== null) {
      node.textContent = String(text);
    }
    return node;
  }

  function append(parent) {
    for (var i = 1; i < arguments.length; i += 1) {
      if (arguments[i]) {
        parent.appendChild(arguments[i]);
      }
    }
    return parent;
  }

  function showStatus(title, message, isError) {
    root.textContent = "";
    var card = h("section", "card status-card" + (isError ? " status-card-error" : ""));
    card.setAttribute("role", isError ? "alert" : "status");
    append(card, h("h1", null, title), h("p", null, message));
    if (isError) {
      var help = h("p", "status-help");
      help.appendChild(document.createTextNode("Los datos se editan en "));
      help.appendChild(h("code", null, "data/desarrolladores.js"));
      help.appendChild(document.createTextNode(". Debe definir window.BEBRAS_TEAM con un objeto válido."));
      card.appendChild(help);
    }
    root.appendChild(card);
  }

  function normalizeText(value) {
    return typeof value === "string" ? value.trim() : "";
  }

  function isPlaceholder(member) {
    return member && member.placeholder === true;
  }

  function safeAvatar(member) {
    var avatar = normalizeText(member && member.avatar);
    if (avatar === "" || /^(javascript|vbscript|data):/i.test(avatar)) {
      return FALLBACK_AVATAR;
    }
    return avatar;
  }

  function phoneHref(phone) {
    var compact = phone.replace(/[^0-9+]/g, "");
    return compact === "" ? "" : "tel:" + compact;
  }

  function emailHref(email) {
    return "mailto:" + email.replace(/^mailto:/i, "");
  }

  function createAvatar(member) {
    var img = document.createElement("img");
    img.className = "person-avatar";
    img.src = safeAvatar(member);
    img.alt = "Avatar de " + normalizeText(member.fullName);
    img.width = 64;
    img.height = 64;
    img.loading = "lazy";
    img.decoding = "async";
    img.addEventListener("error", function () {
      if (img.dataset.fallback === "true") {
        return;
      }
      img.dataset.fallback = "true";
      img.src = FALLBACK_AVATAR;
    });
    return img;
  }

  var SVG_NS = "http://www.w3.org/2000/svg";

  function createContactIcon(kind) {
    var svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");
    svg.setAttribute("class", "contact-icon");
    var path = document.createElementNS(SVG_NS, "path");
    path.setAttribute("fill", "none");
    path.setAttribute("stroke", "currentColor");
    path.setAttribute("stroke-width", "2");
    path.setAttribute("stroke-linecap", "round");
    path.setAttribute("stroke-linejoin", "round");
    path.setAttribute(
      "d",
      kind === "phone"
        ? "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"
        : "M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM22 6l-10 7L2 6"
    );
    svg.appendChild(path);
    return svg;
  }

  function createContact(label, value, href) {
    var item = h("div", "contact-item");
    var term = h("dt", "sr-only", label);
    var detail = h("dd");
    if (href) {
      var link = h("a");
      link.href = href;
      link.appendChild(createContactIcon(label === "Teléfono" ? "phone" : "mail"));
      link.appendChild(document.createTextNode(value));
      detail.appendChild(link);
    } else {
      detail.textContent = value;
    }
    append(item, term, detail);
    return item;
  }

  function createMember(member) {
    var name = normalizeText(member.fullName) || "Integrante sin nombre";
    var phone = normalizeText(member.phone);
    var email = normalizeText(member.email);
    var role = normalizeText(member.role);

    var card = h("article", "person-card");
    if (isPlaceholder(member)) {
      card.classList.add("is-placeholder");
    }

    var top = h("div", "person-top");
    top.appendChild(createAvatar(member));

    var copy = h("div", "person-copy");
    copy.appendChild(h("h3", "person-name", name));

    var meta = h("p", "person-meta");
    if (role) {
      meta.appendChild(h("span", "person-role", role));
    }
    if (isPlaceholder(member)) {
      meta.appendChild(h("span", "person-placeholder", "Ejemplo"));
    }
    if (meta.children.length > 0) {
      copy.appendChild(meta);
    }
    top.appendChild(copy);

    var contacts = h("dl", "contact-list");
    if (phone) {
      contacts.appendChild(createContact("Teléfono", phone, phoneHref(phone)));
    }
    if (email) {
      contacts.appendChild(createContact("Correo", email, emailHref(email)));
    }

    card.appendChild(top);
    if (contacts.children.length > 0) {
      card.appendChild(contacts);
    }
    return card;
  }

  function createGroup(group, index) {
    var title = normalizeText(group.title) || "Equipo " + (index + 1);
    var description = normalizeText(group.description);
    var members = Array.isArray(group.members) ? group.members : [];
    var section = h("section", "team-section");
    section.id = "grupo-" + (normalizeText(group.id) || String(index + 1));

    var heading = h("div", "team-section-heading");
    append(heading, h("h2", null, title));
    if (description) {
      heading.appendChild(h("p", null, description));
    }
    heading.appendChild(h("p", "team-count", members.length === 1 ? "1 integrante" : members.length + " integrantes"));
    section.appendChild(heading);

    if (members.length === 0) {
      section.appendChild(h("p", "team-empty", "Todavía no hay integrantes en este grupo."));
      return section;
    }

    var grid = h("div", "team-grid");
    members.forEach(function (member) {
      if (member && typeof member === "object" && !Array.isArray(member)) {
        grid.appendChild(createMember(member));
      }
    });
    section.appendChild(grid);
    return section;
  }

  function render(data) {
    var groups = Array.isArray(data.groups) ? data.groups : [];
    var title = normalizeText(data.title) || "Equipo y créditos";
    var intro = normalizeText(data.intro);

    root.textContent = "";
    var header = h("header", "team-hero");
    append(header, h("p", "hero-eyebrow", "Quiénes hacen posible el simulador"), h("h1", null, title));
    if (intro) {
      header.appendChild(h("p", "team-lead", intro));
    }

    var hasPlaceholders = groups.some(function (group) {
      return Array.isArray(group && group.members) && group.members.some(isPlaceholder);
    });
    if (hasPlaceholders) {
      var note = h("section", "info-banner team-note");
      note.setAttribute("role", "note");
      append(
        note,
        h("h2", null, "Datos de ejemplo"),
        h("p", null, "Reemplaza los integrantes de ejemplo por la información real en data/desarrolladores.js. El aviso desaparece cuando quites el campo placeholder o lo pongas en false.")
      );
      root.appendChild(note);
    }

    root.appendChild(header);
    if (groups.length === 0) {
      root.appendChild(h("p", "team-empty", "El archivo de datos no contiene grupos todavía."));
      return;
    }
    groups.forEach(function (group, index) {
      if (group && typeof group === "object" && !Array.isArray(group)) {
        root.appendChild(createGroup(group, index));
      }
    });
  }

  var data = window.BEBRAS_TEAM;
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    showStatus(
      "No se pudieron cargar los créditos",
      "Revisa que data/desarrolladores.js exista y esté cargado antes que este script.",
      true
    );
    return;
  }
  render(data);
})();
