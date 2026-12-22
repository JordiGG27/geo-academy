/* Núcleo JSON-LD de GEOmez Academy (simplificación educativa): analizador JSON con mensajes en castellano,
   extracción de nodos y referencias de un documento JSON-LD con vocabulario schema.org, vocabulario reducido
   y comprobaciones de requisitos documentados por Google. No usa ningún servicio externo ni guarda nada.
   Lo usan los simuladores jsonld-grafo, jsonld-validador y jsonld (generador). */
(function () {
  "use strict";

  /* ---------- 1. Analizador JSON con posición y pistas ---------- */
  function parseJSON(text) {
    var s = String(text == null ? "" : text), i = 0, line = 1, col = 1;
    function err(msg) { var e = new Error(msg); e.geo = { line: line, col: col, msg: msg }; throw e; }
    function adv(n) { for (var k = 0; k < (n || 1); k++) { if (s[i] === "\n") { line++; col = 1; } else col++; i++; } }
    function ws() {
      for (;;) {
        var c = s[i];
        if (c === " " || c === "\t" || c === "\n" || c === "\r" || c === "\ufeff") { adv(); continue; }
        if (c === "/" && (s[i + 1] === "/" || s[i + 1] === "*")) err("Comentario no permitido: JSON (y por tanto JSON-LD) no admite comentarios.");
        break;
      }
    }
    function value() {
      ws();
      var c = s[i];
      if (c === undefined) err("El texto termina antes de tiempo: falta cerrar una llave o un corchete.");
      if (c === "{") return obj();
      if (c === "[") return arr();
      if (c === '"') return str();
      if (c === "'") err("Comillas simples: JSON exige comillas dobles (\").");
      if (c === "\u201c" || c === "\u201d" || c === "\u00ab" || c === "\u00bb") err("Comillas tipográficas (“ ” « »): suelen venir de un procesador de textos; usa comillas dobles rectas (\").");
      if (c === "-" || (c >= "0" && c <= "9")) return num();
      if (s.substr(i, 4) === "true") { adv(4); return true; }
      if (s.substr(i, 5) === "false") { adv(5); return false; }
      if (s.substr(i, 4) === "null") { adv(4); return null; }
      err("Carácter inesperado «" + c + "».");
    }
    function obj() {
      var o = {}, keys = {};
      adv(); ws();
      if (s[i] === "}") { adv(); return o; }
      for (;;) {
        ws();
        if (s[i] === "}") err("Coma final antes de «}»: JSON no admite comas después del último elemento.");
        if (s[i] !== '"') err(s[i] === "'" ? "Comillas simples en una clave: usa comillas dobles." : "Se esperaba una clave entre comillas dobles.");
        var kl = line, kc = col, k = str();
        if (keys[k]) { var e2 = new Error(""); e2.geo = { line: kl, col: kc, msg: "Clave repetida «" + k + "» en el mismo objeto: la segunda sustituye a la primera en muchos analizadores." }; dupKeys.push(e2.geo); }
        keys[k] = true;
        ws();
        if (s[i] !== ":") err("Falta «:» después de la clave «" + k + "».");
        adv();
        o[k] = value();
        ws();
        if (s[i] === ",") { adv(); continue; }
        if (s[i] === "}") { adv(); return o; }
        err(s[i] === '"' ? "Falta una coma entre dos propiedades." : "Se esperaba «,» o «}».");
      }
    }
    function arr() {
      var a = [];
      adv(); ws();
      if (s[i] === "]") { adv(); return a; }
      for (;;) {
        ws();
        if (s[i] === "]") err("Coma final antes de «]»: JSON no admite comas después del último elemento.");
        a.push(value());
        ws();
        if (s[i] === ",") { adv(); continue; }
        if (s[i] === "]") { adv(); return a; }
        err("Se esperaba «,» o «]».");
      }
    }
    function str() {
      var out = "";
      adv();
      for (;;) {
        var c = s[i];
        if (c === undefined) err("Cadena sin cerrar: falta la comilla doble final.");
        if (c === "\n") err("Salto de línea dentro de una cadena: ciérrala o escribe \\n.");
        if (c === '"') { adv(); return out; }
        if (c === "\\") {
          var n = s[i + 1], map = { '"': '"', "\\": "\\", "/": "/", b: "\b", f: "\f", n: "\n", r: "\r", t: "\t" };
          if (map[n] !== undefined) { out += map[n]; adv(2); continue; }
          if (n === "u" && /^[0-9a-fA-F]{4}$/.test(s.substr(i + 2, 4))) { out += String.fromCharCode(parseInt(s.substr(i + 2, 4), 16)); adv(6); continue; }
          err("Secuencia de escape no válida «\\" + (n || "") + "».");
        }
        out += c; adv();
      }
    }
    function num() {
      var m = /^-?(0|[1-9]\d*)(\.\d+)?([eE][+-]?\d+)?/.exec(s.slice(i));
      if (!m) err("Número mal formado.");
      if (/^[0-9.,]/.test(s.charAt(i + m[0].length)) && s.charAt(i + m[0].length) === ",") { /* coma decimal: se detecta después */ }
      adv(m[0].length);
      return Number(m[0]);
    }
    var dupKeys = [];
    try {
      var v = value(); ws();
      if (i < s.length) err("Hay texto después del final del JSON. ¿Dos bloques seguidos? Envuélvelos en un array o usa @graph.");
      return { ok: true, value: v, warnings: dupKeys };
    } catch (e) {
      if (e.geo) return { ok: false, error: e.geo, warnings: dupKeys };
      throw e;
    }
  }

  /* ---------- 2. Vocabulario reducido de schema.org ---------- */
  var PARENT = {
    Thing: null, CreativeWork: "Thing", Organization: "Thing", Person: "Thing", Place: "Thing", Product: "Thing", Event: "Thing", Intangible: "Thing", Action: "Thing",
    LocalBusiness: ["Organization", "Place"], Corporation: "Organization", EducationalOrganization: "Organization", NGO: "Organization", OnlineStore: "Organization",
    ProfessionalService: "LocalBusiness", LegalService: "LocalBusiness", Attorney: "LegalService", Notary: "LegalService", FinancialService: "LocalBusiness", AccountingService: "FinancialService",
    MedicalBusiness: "LocalBusiness", MedicalClinic: "MedicalBusiness", Dentist: "MedicalBusiness", Physician: "MedicalBusiness", Store: "LocalBusiness", AutoRepair: "LocalBusiness",
    HomeAndConstructionBusiness: "LocalBusiness", Plumber: "HomeAndConstructionBusiness", Electrician: "HomeAndConstructionBusiness", FoodEstablishment: "LocalBusiness", Restaurant: "FoodEstablishment",
    City: "Place", Country: "Place", AdministrativeArea: "Place",
    ProductGroup: "Product", ProductModel: "Product",
    Article: "CreativeWork", NewsArticle: "Article", BlogPosting: "Article", TechArticle: "Article", Report: "Article",
    WebSite: "CreativeWork", WebPage: "CreativeWork", AboutPage: "WebPage", ContactPage: "WebPage", ProfilePage: "WebPage", FAQPage: "WebPage", CollectionPage: "WebPage", ItemPage: "WebPage", QAPage: "WebPage",
    MediaObject: "CreativeWork", ImageObject: "MediaObject", VideoObject: "MediaObject", SoftwareApplication: "CreativeWork", WebApplication: "SoftwareApplication", MobileApplication: "SoftwareApplication",
    Review: "CreativeWork", HowTo: "CreativeWork", Book: "CreativeWork", Course: "CreativeWork", Dataset: "CreativeWork",
    Question: "CreativeWork", Answer: "CreativeWork", Comment: "CreativeWork",
    Offer: "Intangible", AggregateOffer: "Offer", Service: "Intangible", Brand: "Intangible", ItemList: "Intangible", BreadcrumbList: "ItemList", ListItem: "Intangible", OfferCatalog: "ItemList",
    Rating: "Intangible", AggregateRating: "Rating", StructuredValue: "Intangible", PostalAddress: "ContactPoint", ContactPoint: "StructuredValue", GeoCoordinates: "StructuredValue",
    OpeningHoursSpecification: "StructuredValue", PriceSpecification: "StructuredValue", UnitPriceSpecification: "PriceSpecification", MonetaryAmount: "StructuredValue", QuantitativeValue: "StructuredValue",
    PropertyValue: "StructuredValue", OfferShippingDetails: "StructuredValue", ShippingDeliveryTime: "StructuredValue", MerchantReturnPolicy: "Intangible", DefinedRegion: "StructuredValue",
    Audience: "Intangible", Certification: "CreativeWork", EducationalOccupationalCredential: "CreativeWork", DefinedTerm: "Intangible", Occupation: "Intangible",
    SearchAction: "Action", EntryPoint: "Intangible", SpeakableSpecification: "Intangible", Country_: "Place"
  };
  var DEPRECATED = { ProfessionalService: "schema.org lo marca como obsoleto por confusión con Service; usa un subtipo concreto de LocalBusiness (LegalService, Dentist, AccountingService…) o LocalBusiness" };
  var P = {
    Thing: "name description url image sameAs identifier alternateName mainEntityOfPage potentialAction subjectOf disambiguatingDescription additionalType",
    CreativeWork: "author publisher datePublished dateModified dateCreated headline about mentions inLanguage isPartOf mainEntity keywords review aggregateRating text thumbnailUrl creator contributor copyrightHolder copyrightYear license genre offers audience citation hasPart position isBasedOn editor provider funder sourceOrganization video encoding",
    Article: "articleBody articleSection wordCount speakable backstory pageStart pageEnd",
    WebPage: "breadcrumb primaryImageOfPage lastReviewed reviewedBy speakable significantLink relatedLink mainContentOfPage",
    WebSite: "issn",
    Organization: "legalName logo address telephone email faxNumber foundingDate dissolutionDate founder founders numberOfEmployees vatID taxID leiCode duns iso6523Code naics globalLocationNumber contactPoint department parentOrganization subOrganization member memberOf brand areaServed award employee employees hasOfferCatalog makesOffer aggregateRating review knowsAbout knowsLanguage slogan location hasCredential ethicsPolicy publishingPrinciples sponsor funder owns seeks hasMerchantReturnPolicy hasShippingService",
    Place: "address geo telephone hasMap openingHoursSpecification containedInPlace containsPlace latitude longitude photo faxNumber globalLocationNumber isAccessibleForFree publicAccess smokingAllowed maximumAttendeeCapacity amenityFeature",
    LocalBusiness: "openingHours priceRange paymentAccepted currenciesAccepted branchOf",
    FoodEstablishment: "servesCuisine menu hasMenu acceptsReservations starRating",
    MedicalBusiness: "medicalSpecialty isAcceptingNewPatients",
    Physician: "medicalSpecialty availableService hospitalAffiliation",
    Person: "givenName familyName additionalName honorificPrefix honorificSuffix jobTitle worksFor affiliation alumniOf knowsAbout knowsLanguage hasCredential hasOccupation email telephone memberOf award birthDate nationality gender address colleague follows homeLocation workLocation spouse parent children sibling",
    Product: "brand offers sku gtin gtin8 gtin12 gtin13 gtin14 isbn mpn model manufacturer category color material size pattern aggregateRating review hasMerchantReturnPolicy isVariantOf additionalProperty weight width height depth audience hasCertification award productID releaseDate itemCondition logo slogan countryOfOrigin isAccessoryOrSparePartFor isRelatedTo isSimilarTo hasAdultConsideration",
    ProductGroup: "hasVariant variesBy productGroupID",
    Offer: "price priceCurrency availability itemCondition priceValidUntil seller shippingDetails hasMerchantReturnPolicy validFrom validThrough priceSpecification eligibleRegion areaServed itemOffered businessFunction availabilityStarts availabilityEnds inventoryLevel deliveryLeadTime eligibleQuantity category gtin sku mpn priceType validForMemberTier",
    AggregateOffer: "lowPrice highPrice offerCount",
    Service: "provider serviceType areaServed offers audience availableChannel hasOfferCatalog termsOfService brand category aggregateRating review serviceOutput isRelatedTo isSimilarTo logo slogan providerMobility broker",
    Brand: "logo slogan aggregateRating review",
    ItemList: "itemListElement numberOfItems itemListOrder",
    ListItem: "position item nextItem previousItem",
    Question: "acceptedAnswer suggestedAnswer answerCount upvoteCount eduQuestionType",
    Answer: "upvoteCount parentItem answerExplanation",
    Comment: "upvoteCount downvoteCount parentItem",
    Review: "reviewRating itemReviewed reviewBody positiveNotes negativeNotes reviewAspect",
    Rating: "ratingValue bestRating worstRating ratingExplanation reviewAspect",
    AggregateRating: "reviewCount ratingCount itemReviewed",
    ContactPoint: "contactType telephone email areaServed availableLanguage hoursAvailable contactOption productSupported faxNumber",
    PostalAddress: "streetAddress addressLocality addressRegion postalCode addressCountry postOfficeBoxNumber",
    GeoCoordinates: "latitude longitude elevation address addressCountry postalCode",
    OpeningHoursSpecification: "dayOfWeek opens closes validFrom validThrough",
    MediaObject: "contentUrl embedUrl width height uploadDate duration encodingFormat contentSize caption",
    ImageObject: "caption exifData representativeOfPage embeddedTextCaption",
    VideoObject: "transcript videoQuality thumbnail",
    SoftwareApplication: "applicationCategory applicationSubCategory operatingSystem softwareVersion downloadUrl featureList installUrl memoryRequirements storageRequirements screenshot softwareHelp permissions countriesSupported availableOnDevice",
    PriceSpecification: "price priceCurrency minPrice maxPrice valueAddedTaxIncluded validFrom validThrough eligibleQuantity membershipPointsEarned validForMemberTier",
    UnitPriceSpecification: "priceType unitCode referenceQuantity billingDuration",
    MonetaryAmount: "currency value minValue maxValue",
    QuantitativeValue: "value unitCode unitText minValue maxValue",
    PropertyValue: "propertyID value unitCode unitText valueReference minValue maxValue",
    OfferShippingDetails: "shippingRate shippingDestination deliveryTime doesNotShip shippingSettingsLink",
    ShippingDeliveryTime: "handlingTime transitTime cutoffTime businessDays",
    DefinedRegion: "addressCountry addressRegion postalCode",
    MerchantReturnPolicy: "applicableCountry returnPolicyCategory merchantReturnDays returnMethod returnFees returnShippingFeesAmount itemCondition merchantReturnLink",
    Audience: "audienceType geographicArea",
    Certification: "certificationIdentification certificationStatus issuedBy validFrom expires certificationRating hasMeasurement auditDate",
    EducationalOccupationalCredential: "credentialCategory recognizedBy educationalLevel validFor validIn",
    DefinedTerm: "termCode inDefinedTermSet",
    Occupation: "occupationalCategory skills qualifications responsibilities",
    Event: "startDate endDate location organizer performer eventStatus eventAttendanceMode offers",
    Action: "target query-input object result agent",
    SearchAction: "query",
    EntryPoint: "urlTemplate actionPlatform contentType encodingType httpMethod",
    SpeakableSpecification: "cssSelector xpath",
    HowTo: "step tool supply totalTime estimatedCost yield",
    Course: "courseCode hasCourseInstance coursePrerequisites educationalCredentialAwarded",
    Book: "isbn bookFormat numberOfPages illustrator bookEdition",
    Dataset: "distribution variableMeasured temporalCoverage spatialCoverage includedInDataCatalog",
    ProfilePage: "", AboutPage: "", ContactPage: "", FAQPage: "", CollectionPage: "", ItemPage: "", QAPage: ""
  };
  var PROPS = {};
  Object.keys(P).forEach(function (t) { PROPS[t] = {}; P[t].split(/\s+/).forEach(function (p) { if (p) PROPS[t][p] = true; }); });

  function parents(t) { var p = PARENT[t]; return p == null ? [] : (Array.isArray(p) ? p : [p]); }
  function ancestors(t) {
    var out = [], seen = {}, stack = [t];
    while (stack.length) { var x = stack.shift(); if (seen[x]) continue; seen[x] = true; out.push(x); stack = stack.concat(parents(x)); }
    return out;
  }
  function knownType(t) { return Object.prototype.hasOwnProperty.call(PARENT, t) && t !== "Country_"; }
  function isA(t, base) { return ancestors(t).indexOf(base) >= 0; }
  function anyIsA(types, base) { return (types || []).some(function (t) { return isA(t, base); }); }
  function propAllowed(types, prop) {
    var known = types.filter(knownType);
    if (!known.length) return null; // no se puede comprobar
    return known.some(function (t) { return ancestors(t).some(function (a) { return PROPS[a] && PROPS[a][prop]; }); });
  }
  /* Familia para colorear el grafo (clases g-t-* de graph-core). */
  function family(types) {
    types = types || [];
    var order = [["Person", "person"], ["LocalBusiness", "place"], ["Organization", "organization"], ["Product", "product"], ["Offer", "service"], ["Service", "service"], ["Article", "article"], ["WebPage", "concept"], ["WebSite", "concept"], ["CreativeWork", "article"], ["Place", "place"]];
    for (var i = 0; i < order.length; i++) if (anyIsA(types, order[i][0])) return order[i][1];
    return "concept";
  }

  /* ---------- 3. Extracción de nodos y referencias ---------- */
  function asArray(v) { return v == null ? [] : (Array.isArray(v) ? v : [v]); }
  function typesOf(o) { return asArray(o["@type"]).map(function (t) { return String(t).replace(/^(https?:\/\/schema\.org\/|schema:)/, ""); }); }
  function isRef(o) { return o && typeof o === "object" && !Array.isArray(o) && Object.keys(o).length === 1 && typeof o["@id"] === "string"; }
  function isNodeObj(o) { return o && typeof o === "object" && !Array.isArray(o) && !("@value" in o) && !("@list" in o); }

  function extract(doc) {
    var res = { context: null, nodes: [], byKey: {}, edges: [], refs: [], conflicts: [], roots: [] };
    var blank = 0;
    var top = Array.isArray(doc) ? doc : [doc];
    var items = [];
    top.forEach(function (d) {
      if (!d || typeof d !== "object") return;
      if (d["@context"] != null && res.context == null) res.context = d["@context"];
      if (Array.isArray(d["@graph"])) {
        d["@graph"].forEach(function (g) { items.push(g); });
        var rest = Object.keys(d).filter(function (k) { return k !== "@context" && k !== "@graph"; });
        if (rest.length) items.push(d);
      } else items.push(d);
    });
    function node(o, ctxTop) {
      var key = typeof o["@id"] === "string" ? o["@id"] : "_:b" + (blank++);
      var n = res.byKey[key];
      if (!n) { n = { key: key, id: typeof o["@id"] === "string" ? o["@id"] : null, types: [], props: {}, defs: 0 }; res.byKey[key] = n; res.nodes.push(n); }
      n.defs++;
      typesOf(o).forEach(function (t) { if (n.types.indexOf(t) < 0) n.types.push(t); });
      Object.keys(o).forEach(function (k) {
        if (k.charAt(0) === "@") return;
        var vals = asArray(o[k]);
        vals.forEach(function (v) {
          if (isRef(v)) { res.edges.push({ s: key, t: v["@id"], label: k }); res.refs.push(v["@id"]); addProp(n, k, { ref: v["@id"] }); }
          else if (isNodeObj(v)) { var c = node(v, false); res.edges.push({ s: key, t: c.key, label: k, nested: true }); addProp(n, k, { ref: c.key, nested: true }); }
          else addProp(n, k, v && typeof v === "object" && "@value" in v ? v["@value"] : v);
        });
      });
      return n;
    }
    function addProp(n, k, v) {
      if (!n.props[k]) n.props[k] = [];
      var sv = JSON.stringify(v);
      if (n.defs > 1 && n.props[k].length && n.props[k].every(function (x) { return JSON.stringify(x) !== sv; }) && !(v && v.ref)) {
        res.conflicts.push({ key: n.key, prop: k, a: n.props[k][0], b: v });
      }
      if (n.props[k].every(function (x) { return JSON.stringify(x) !== sv; })) n.props[k].push(v);
    }
    items.forEach(function (it) { if (it && typeof it === "object" && !Array.isArray(it)) { if (isRef(it)) return; res.roots.push(node(it, true).key); } });
    var defined = {};
    res.nodes.forEach(function (n) { defined[n.key] = true; });
    res.dangling = res.refs.filter(function (r, i, a) { return !defined[r] && a.indexOf(r) === i; });
    return res;
  }

  /* ---------- 4. Comprobaciones ---------- */
  var ISO_DATE = /^\d{4}(-\d{2}(-\d{2}([T ]\d{2}:\d{2}(:\d{2}(\.\d+)?)?(Z|[+-]\d{2}:?\d{2})?)?)?)?$/;
  var DATE_PROPS = { datePublished: 1, dateModified: 1, dateCreated: 1, foundingDate: 1, birthDate: 1, priceValidUntil: 1, validFrom: 1, validThrough: 1, uploadDate: 1, startDate: 1, endDate: 1, releaseDate: 1 };
  var URL_PROPS = { url: 1, sameAs: 1, logo: 1, image: 1, contentUrl: 1, hasMap: 1, downloadUrl: 1 };
  var RANGES = {
    author: ["Person", "Organization"], publisher: ["Organization", "Person"], worksFor: ["Organization"], manufacturer: ["Organization"], provider: ["Organization", "Person"],
    brand: ["Brand", "Organization"], offers: ["Offer", "Demand"], address: ["PostalAddress"], geo: ["GeoCoordinates", "GeoShape"], aggregateRating: ["AggregateRating"],
    review: ["Review"], reviewRating: ["Rating"], itemListElement: ["ListItem", "Thing"], breadcrumb: ["BreadcrumbList"], contactPoint: ["ContactPoint"], parentOrganization: ["Organization"],
    acceptedAnswer: ["Answer", "ItemList"], isPartOf: ["CreativeWork", "URL"], mainEntityOfPage: ["CreativeWork", "URL"], founder: ["Person", "Organization"], seller: ["Organization", "Person"],
    hasMerchantReturnPolicy: ["MerchantReturnPolicy"], shippingDetails: ["OfferShippingDetails"], openingHoursSpecification: ["OpeningHoursSpecification"], department: ["Organization"]
  };
  var SELF_REVIEW_FAM = ["Organization", "LocalBusiness"];

  function first(n, p) { var v = n.props[p]; return v && v.length ? v[0] : undefined; }
  function has(n, p) { return n.props[p] && n.props[p].length > 0; }

  function check(text, opts) {
    opts = opts || {};
    var out = { ok: false, syntax: null, items: [], model: null, counts: { error: 0, warn: 0, info: 0, google: 0 } };
    function add(level, area, msg, where) { out.items.push({ level: level, area: area, msg: msg, where: where || "" }); out.counts[level === "google" ? "google" : level]++; }
    var p = parseJSON(text);
    if (!p.ok) { out.syntax = p.error; add("error", "Sintaxis JSON", p.error.msg, "línea " + p.error.line + ", columna " + p.error.col); return out; }
    p.warnings.forEach(function (w) { add("warn", "Sintaxis JSON", w.msg, "línea " + w.line + ", columna " + w.col); });
    var doc = p.value;
    if (!doc || typeof doc !== "object") { add("error", "JSON-LD", "El documento debe ser un objeto o un array de objetos."); return out; }
    var m = extract(doc);
    out.model = m; out.ok = true;
    var ctx = m.context;
    if (ctx == null) add("error", "JSON-LD", "Falta @context: sin él, los nombres de tipos y propiedades no se asocian a schema.org.");
    else if (typeof ctx === "string" && !/^https?:\/\/schema\.org\/?$/.test(ctx)) add("warn", "JSON-LD", "@context no es schema.org («" + ctx + "»). El simulador solo conoce schema.org.");
    else if (typeof ctx === "object" && !Array.isArray(ctx) && !ctx["@vocab"]) add("info", "JSON-LD", "@context es un objeto: el simulador no lo expande; comprueba el resultado con el validador de schema.org.");
    if (!m.nodes.length) add("error", "JSON-LD", "No hay ningún nodo (objeto con @type o @id).");

    m.nodes.forEach(function (n) {
      var where = (n.id || n.key) + (n.types.length ? " (" + n.types.join(", ") + ")" : "");
      if (!n.types.length) add("warn", "schema.org", "Nodo sin @type: un sistema no sabe qué clase de cosa es.", where);
      n.types.forEach(function (t) {
        if (!knownType(t)) add("info", "schema.org", "«" + t + "» no está en el vocabulario reducido del simulador: compruébalo en schema.org (mayúsculas incluidas).", where);
        if (DEPRECATED[t]) add("warn", "schema.org", t + ": " + DEPRECATED[t] + ".", where);
      });
      Object.keys(n.props).forEach(function (k) {
        var ok = propAllowed(n.types, k);
        if (ok === false) add("warn", "schema.org", "La propiedad «" + k + "» no corresponde a " + n.types.join(", ") + " en el vocabulario reducido del simulador (revisa la ortografía o el tipo).", where);
        n.props[k].forEach(function (v) {
          if (DATE_PROPS[k] && typeof v === "string" && !ISO_DATE.test(v)) add("warn", "Formato", "«" + k + "» = «" + v + "» no está en formato ISO 8601 (AAAA-MM-DD).", where);
          if (URL_PROPS[k] && typeof v === "string" && !/^https?:\/\//.test(v)) add("warn", "Formato", "«" + k + "» debería ser una URL absoluta (empieza por https://).", where);
          if (k === "priceCurrency" && typeof v === "string" && !/^[A-Z]{3}$/.test(v)) add("warn", "Formato", "priceCurrency debe ser un código ISO 4217 de tres letras (EUR, USD…), no «" + v + "».", where);
          if (k === "price" && typeof v === "string" && !/^\d+(\.\d+)?$/.test(v)) add("warn", "Formato", "price = «" + v + "»: usa un número con punto decimal y sin símbolo de moneda (p. ej. 149.90).", where);
          if ((k === "ratingValue" || k === "bestRating" || k === "worstRating" || k === "latitude" || k === "longitude") && typeof v === "string" && /,/.test(v)) add("warn", "Formato", "«" + k + "» = «" + v + "»: usa punto decimal, no coma.", where);
          if (k === "telephone" && typeof v === "string" && !/^\+\d/.test(v.replace(/\s/g, ""))) add("info", "Formato", "telephone sin prefijo internacional (+34…): recomendable para desambiguar.", where);
          if (v && v.ref && RANGES[k]) {
            var tn = m.byKey[v.ref];
            if (tn && tn.types.length && !RANGES[k].some(function (r) { return anyIsA(tn.types, r); })) add("warn", "schema.org", "«" + k + "» apunta a " + tn.types.join(", ") + "; se espera " + RANGES[k].join(" o ") + ".", where);
          }
          if (!(v && v.ref) && RANGES[k] && typeof v === "string" && ["author", "worksFor", "manufacturer", "provider", "brand", "publisher"].indexOf(k) >= 0) add("info", "schema.org", "«" + k + "» es un texto; un nodo (" + RANGES[k].join(" u ") + ") con @id conecta mejor el grafo.", where);
        });
      });
      if (n.defs > 1) add("info", "Grafo", "El @id «" + n.id + "» se define " + n.defs + " veces en el documento; JSON-LD fusiona las definiciones.", where);
    });
    m.conflicts.forEach(function (c) { add("warn", "Grafo", "Valores distintos para «" + c.prop + "» en dos definiciones de «" + c.key + "»: " + JSON.stringify(c.a) + " y " + JSON.stringify(c.b) + ".", c.key); });
    m.dangling.forEach(function (r) { add("info", "Grafo", "Referencia a «" + r + "» sin definición en este documento: correcto si se define en otra página del sitio con ese mismo @id; si no, es una referencia rota.", r); });
    var orgs = m.nodes.filter(function (n) { return anyIsA(n.types, "Organization") && !n.id; });
    if (orgs.length) add("info", "Grafo", "Hay " + orgs.length + " organización(es) sin @id: no se pueden referenciar desde otros nodos ni páginas.");
    var sameNames = {};
    m.nodes.forEach(function (n) { var nm = first(n, "name"); if (typeof nm === "string" && anyIsA(n.types, "Organization")) (sameNames[nm] = sameNames[nm] || []).push(n.key); });
    Object.keys(sameNames).forEach(function (nm) { if (sameNames[nm].length > 1) add("warn", "Grafo", "La organización «" + nm + "» aparece como " + sameNames[nm].length + " nodos distintos: probablemente es la misma entidad duplicada (usa un único @id).", nm); });

    googleChecks(m, add);
    return out;
  }

  /* Requisitos documentados por Google (consulta 2026-12-21). Se aplican solo a los tipos con función en la Búsqueda. */
  function googleChecks(m, add) {
    m.nodes.forEach(function (n) {
      var where = (n.id || n.key) + " (" + n.types.join(", ") + ")";
      var T = n.types;
      if (T.indexOf("FAQPage") >= 0) add("google", "Google", "FAQPage: Google dejó de mostrar el resultado enriquecido de FAQ el 2026-05-07 (S134). El marcado sigue siendo válido en schema.org, pero ya no da esa función.", where);
      if (T.indexOf("HowTo") >= 0) add("google", "Google", "HowTo: ya no figura en la galería de funciones de Google (S135).", where);
      if (anyIsA(T, "Product") && !anyIsA(T, "ProductGroup")) {
        var off = (n.props.offers || []).map(function (o) { return o && o.ref ? m.byKey[o.ref] : null; }).filter(Boolean);
        if (!has(n, "name")) add("google", "Google", "Product sin name: obligatorio para fragmentos de producto y fichas de comerciante.", where);
        if (!off.length && !has(n, "review") && !has(n, "aggregateRating")) add("google", "Google", "Product sin offers, review ni aggregateRating: no es elegible para fragmentos de producto.", where);
        off.forEach(function (o) {
          if (o.types.indexOf("AggregateOffer") >= 0) add("google", "Google", "Fichas de comerciante requieren Offer, no AggregateOffer (S137).", where);
          var pr = first(o, "price");
          if (pr == null && !has(o, "priceSpecification")) add("google", "Google", "Offer sin price: obligatorio para fichas de comerciante (S137).", where);
          else if (pr != null && Number(pr) <= 0) add("google", "Google", "Las fichas de comerciante requieren un precio mayor que cero (S137).", where);
          if (!has(o, "priceCurrency") && !has(o, "priceSpecification")) add("google", "Google", "Offer sin priceCurrency (código ISO 4217): obligatorio (S137).", where);
        });
        if (off.length && !has(n, "image")) add("google", "Google", "Product con offers sin image: obligatoria para fichas de comerciante (S137).", where);
      }
      if (anyIsA(T, "LocalBusiness")) {
        if (!has(n, "name")) add("google", "Google", "LocalBusiness sin name (obligatorio, S139).", where);
        if (!has(n, "address")) add("google", "Google", "LocalBusiness sin address (obligatorio, S139).", where);
      }
      if (T.indexOf("BreadcrumbList") >= 0) {
        var items = (n.props.itemListElement || []).map(function (x) { return x && x.ref ? m.byKey[x.ref] : null; }).filter(Boolean);
        if (items.length < 2) add("google", "Google", "BreadcrumbList necesita al menos dos ListItem (S140).", where);
        items.forEach(function (li, idx) {
          if (!has(li, "position")) add("google", "Google", "ListItem " + (idx + 1) + " sin position (S140).", where);
          if (!has(li, "name") && !(li.props.item && li.props.item[0] && li.props.item[0].ref)) add("google", "Google", "ListItem " + (idx + 1) + " sin name (S140).", where);
          if (!has(li, "item") && idx < items.length - 1) add("google", "Google", "ListItem " + (idx + 1) + " sin item: solo puede omitirse en el último (S140).", where);
        });
      }
      if (anyIsA(T, "SoftwareApplication")) {
        var so = (n.props.offers || []).map(function (o) { return o && o.ref ? m.byKey[o.ref] : null; }).filter(Boolean);
        if (!so.some(function (o) { return has(o, "price"); })) add("google", "Google", "SoftwareApplication sin offers.price (0 si es gratuita) (S141).", where);
        if (!has(n, "aggregateRating") && !has(n, "review")) add("google", "Google", "SoftwareApplication sin aggregateRating ni review (uno de los dos es obligatorio, S141).", where);
      }
      if (anyIsA(T, "Article")) {
        ["headline", "datePublished", "image", "author"].forEach(function (p) { if (!has(n, p)) add("google", "Google", "Article sin «" + p + "» (recomendada, no obligatoria; S120).", where); });
        (n.props.author || []).forEach(function (a) {
          var an = a && a.ref ? m.byKey[a.ref] : null, nm = an ? first(an, "name") : (typeof a === "string" ? a : null);
          if (typeof nm === "string" && /( y |,|publicado por|^dr\.|^dra\.)/i.test(nm)) add("google", "Google", "author.name «" + nm + "»: solo el nombre, un autor por campo (S120).", where);
          if (an && !has(an, "url") && !has(an, "sameAs")) add("google", "Google", "El autor no tiene url ni sameAs hacia una página que lo identifique (S120).", where);
        });
      }
      if (SELF_REVIEW_FAM.some(function (f) { return anyIsA(T, f); }) && (has(n, "aggregateRating") || has(n, "review"))) {
        add("google", "Google", "Valoraciones en un nodo Organization/LocalBusiness: si son reseñas sobre la propia empresa publicadas en su web, son autoatribuidas y no elegibles para estrellas (S138).", where);
      }
      if (T.indexOf("WebSite") >= 0 && (!has(n, "name") || !has(n, "url"))) add("google", "Google", "WebSite para el nombre del sitio requiere name y url, en la página de inicio (S142).", where);
    });
  }

  /* ---------- 5. Generador ---------- */
  function slug(s) { return String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); }
  function clean(o) {
    if (Array.isArray(o)) { var a = o.map(clean).filter(function (x) { return x !== undefined; }); return a.length ? a : undefined; }
    if (o && typeof o === "object") {
      var r = {}, n = 0;
      Object.keys(o).forEach(function (k) { var v = clean(o[k]); if (v !== undefined) { r[k] = v; n++; } });
      return n && !(n === 1 && r["@type"]) ? r : undefined;
    }
    return o === "" || o == null ? undefined : o;
  }
  /* f: campos del formulario. kind: organizacion | local | producto | servicio | articulo */
  function generate(kind, f) {
    f = f || {};
    var base = String(f.web || "https://empresa.example").replace(/\/+$/, "");
    var ORG = base + "/#organizacion", SITE = base + "/#sitio";
    var page = base + (f.path ? "/" + String(f.path).replace(/^\/+/, "") : "/");
    var sameAs = String(f.sameAs || "").split(/\s+/).filter(Boolean);
    var org = {
      "@type": kind === "local" ? (f.subtype || "LocalBusiness") : "Organization", "@id": ORG,
      name: f.name, legalName: f.legalName, url: base + "/", logo: f.logo, description: f.description,
      telephone: f.telephone, email: f.email, foundingDate: f.foundingDate, vatID: f.vatID, sameAs: sameAs,
      address: (f.street || f.city) ? { "@type": "PostalAddress", streetAddress: f.street, postalCode: f.postalCode, addressLocality: f.city, addressRegion: f.region, addressCountry: f.country || "ES" } : undefined
    };
    if (kind === "local") { org.priceRange = f.priceRange; org.openingHours = f.openingHours; if (f.lat && f.lng) org.geo = { "@type": "GeoCoordinates", latitude: Number(f.lat), longitude: Number(f.lng) }; }
    var site = { "@type": "WebSite", "@id": SITE, url: base + "/", name: f.siteName || f.name, inLanguage: f.lang || "es", publisher: { "@id": ORG } };
    var graph = [org, site];
    var wp = { "@type": "WebPage", "@id": page + "#pagina", url: page, name: f.pageTitle, isPartOf: { "@id": SITE }, inLanguage: f.lang || "es" };
    if (kind === "producto") {
      var pid = page + "#producto";
      graph.push({ "@type": "Product", "@id": pid, name: f.productName, description: f.productDescription, image: f.productImage, sku: f.sku, gtin: f.gtin, mpn: f.mpn, brand: f.brand ? { "@type": "Brand", name: f.brand } : undefined, manufacturer: { "@id": ORG },
        offers: f.price ? { "@type": "Offer", price: String(f.price).replace(",", "."), priceCurrency: f.currency || "EUR", availability: "https://schema.org/" + (f.availability || "InStock"), url: page, seller: { "@id": ORG } } : undefined });
      wp.mainEntity = { "@id": pid }; wp["@type"] = "ItemPage";
    } else if (kind === "servicio") {
      var sid = page + "#servicio";
      graph.push({ "@type": "Service", "@id": sid, name: f.serviceName, serviceType: f.serviceType, description: f.serviceDescription, provider: { "@id": ORG }, areaServed: f.areaServed ? String(f.areaServed).split(/\s*,\s*/).map(function (a) { return { "@type": "City", name: a }; }) : undefined });
      wp.mainEntity = { "@id": sid };
    } else if (kind === "articulo") {
      var aid = page + "#articulo", per = f.authorUrl ? String(f.authorUrl).replace(/#.*$/, "") + "#persona" : base + "/equipo/" + slug(f.authorName) + "/#persona";
      graph.push({ "@type": f.articleType || "Article", "@id": aid, headline: f.headline, description: f.articleDescription, image: f.articleImage, datePublished: f.datePublished, dateModified: f.dateModified || f.datePublished,
        author: f.authorName ? { "@id": per } : undefined, publisher: { "@id": ORG }, mainEntityOfPage: { "@id": page + "#pagina" }, inLanguage: f.lang || "es" });
      if (f.authorName) graph.push({ "@type": "Person", "@id": per, name: f.authorName, jobTitle: f.authorJob, url: f.authorUrl || per.replace(/#persona$/, ""), worksFor: { "@id": ORG }, sameAs: String(f.authorSameAs || "").split(/\s+/).filter(Boolean) });
      wp.mainEntity = { "@id": aid };
    } else if (kind === "organizacion" || kind === "local") {
      wp["@type"] = f.homepage === false ? "AboutPage" : "WebPage";
      wp.about = { "@id": ORG };
    }
    graph.push(wp);
    var doc = { "@context": "https://schema.org", "@graph": graph };
    return clean(doc);
  }
  function stringify(doc) { return JSON.stringify(doc, null, 2); }



  /* ---------- 7. Ejemplos (datos ficticios) ---------- */
  var PRESETS = {
    conectado: { label: "Grafo conectado (fabricante, artículo y autora)", text: JSON.stringify({ "@context": "https://schema.org", "@graph": [
      { "@type": "Organization", "@id": "https://valvulas.example/#organizacion", name: "Válvulas Ejemplo", legalName: "Válvulas Ejemplo, S.L.", url: "https://valvulas.example/", logo: "https://valvulas.example/img/logo.png", vatID: "ESB00000000", sameAs: ["https://www.linkedin.com/company/valvulas-ejemplo"], address: { "@type": "PostalAddress", streetAddress: "C/ Ejemplo 1", postalCode: "08201", addressLocality: "Sabadell", addressCountry: "ES" } },
      { "@type": "WebSite", "@id": "https://valvulas.example/#sitio", url: "https://valvulas.example/", name: "Válvulas Ejemplo", publisher: { "@id": "https://valvulas.example/#organizacion" } },
      { "@type": "WebPage", "@id": "https://valvulas.example/guias/vapor/#pagina", url: "https://valvulas.example/guias/vapor/", isPartOf: { "@id": "https://valvulas.example/#sitio" }, mainEntity: { "@id": "https://valvulas.example/guias/vapor/#articulo" } },
      { "@type": "Article", "@id": "https://valvulas.example/guias/vapor/#articulo", headline: "Cómo elegir una válvula para vapor", image: "https://valvulas.example/img/vapor.jpg", datePublished: "2026-11-03", dateModified: "2026-12-15", author: { "@id": "https://valvulas.example/equipo/marta-ruiz/#persona" }, publisher: { "@id": "https://valvulas.example/#organizacion" }, about: { "@id": "https://valvulas.example/productos/vb50/#producto" } },
      { "@type": "Person", "@id": "https://valvulas.example/equipo/marta-ruiz/#persona", name: "Marta Ruiz", jobTitle: "Directora técnica", url: "https://valvulas.example/equipo/marta-ruiz/", worksFor: { "@id": "https://valvulas.example/#organizacion" } }
    ] }, null, 2) },
    descosido: { label: "Grafo descosido (plugin y tema duplicando marcado)", text: JSON.stringify([
      { "@context": "https://schema.org", "@type": "Organization", name: "Válvulas Ejemplo", url: "https://valvulas.example/" },
      { "@context": "https://schema.org", "@type": "Organization", name: "Válvulas Ejemplo", url: "https://valvulas.example", telephone: "930 000 000" },
      { "@context": "https://schema.org", "@type": "BlogPosting", headline: "Cómo elegir una válvula para vapor", datePublished: "03/11/2026", author: "Publicado por Dra. Marta Ruiz y Joan Puig", publisher: { "@id": "https://valvulas.example/#org" }, isPartOf: { "@id": "https://valvulas.example/#website" } }
    ], null, 2) },
    producto: { label: "Ficha de producto con errores de requisitos", text: JSON.stringify({ "@context": "https://schema.org", "@type": "Product", name: "Válvula de bola DN50", brand: "Válvulas Ejemplo", aggregateRating: { "@type": "AggregateRating", ratingValue: "4,8", reviewCount: 12 }, offers: { "@type": "AggregateOffer", lowPrice: "120", highPrice: "180", priceCurrency: "€" } }, null, 2) },
    sintaxis: { label: "Error de sintaxis (coma final)", text: '{\n  "@context": "https://schema.org",\n  "@type": "Organization",\n  "name": "Válvulas Ejemplo",\n  "url": "https://valvulas.example/",\n}' }
  };

  /* ---------- 6. Utilidades de interfaz compartidas ---------- */
  function esc(x) { return String(x).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  var LEVEL = { error: ["Error", "callout-error"], warn: ["Aviso", "callout-advertencia"], info: ["Nota", "callout-info"], google: ["Google", "callout-evidencia"] };
  function reportHTML(r) {
    var c = r.counts;
    var h = '<div class="stat-row"><div><strong>' + c.error + '</strong><span class="small">errores</span></div><div><strong>' + c.warn + '</strong><span class="small">avisos</span></div><div><strong>' + c.info + '</strong><span class="small">notas</span></div><div><strong>' + c.google + '</strong><span class="small">requisitos de Google</span></div></div>';
    if (!r.items.length) return h + '<p class="sim-explain">Sin errores ni avisos en las comprobaciones del simulador. Valida también con el validador de schema.org y la prueba de resultados enriquecidos de Google.</p>';
    ["error", "warn", "google", "info"].forEach(function (lv) {
      var its = r.items.filter(function (i) { return i.level === lv; });
      if (!its.length) return;
      h += '<div class="callout ' + LEVEL[lv][1] + '"><p class="callout-title">' + LEVEL[lv][0] + " (" + its.length + ')</p><ul>' + its.map(function (i) { return "<li><strong>" + esc(i.area) + ":</strong> " + esc(i.msg) + (i.where ? ' <span class="small">(' + esc(i.where) + ")</span>" : "") + "</li>"; }).join("") + "</ul></div>";
    });
    return h;
  }
  function shortLabel(n) {
    var nm = n.props.name && typeof n.props.name[0] === "string" ? n.props.name[0] : (n.props.headline && typeof n.props.headline[0] === "string" ? n.props.headline[0] : null);
    var t = n.types.join("/") || "sin tipo";
    return nm ? nm + " (" + t + ")" : (n.id ? n.id.replace(/^https?:\/\/[^/]+/, "") : t);
  }
  function graphElement(m, opts) {
    opts = opts || {};
    var nodes = m.nodes.filter(function (n) { return !opts.hideValues || n.id || m.edges.some(function (e) { return e.t === n.key && !e.nested; }) || !n.types.some(function (t) { return ["PostalAddress", "GeoCoordinates", "Offer", "Brand", "AggregateRating", "Rating", "ContactPoint", "OpeningHoursSpecification", "ListItem", "ImageObject"].indexOf(t) >= 0; }); });
    var keep = {}; nodes.forEach(function (n) { keep[n.key] = true; });
    var gn = nodes.map(function (n) { return { id: n.key, label: shortLabel(n), type: family(n.types) }; });
    m.dangling.forEach(function (d) { gn.push({ id: d, label: "¿" + d.replace(/^https?:\/\/[^/]+/, "") + "?", type: "otro" }); keep[d] = true; });
    var ge = m.edges.filter(function (e) { return keep[e.s] && keep[e.t]; }).map(function (e) { return { s: e.s, t: e.t, label: e.label }; });
    var hi = {}; m.dangling.forEach(function (d) { hi[d] = true; });
    return window.GeoGraph.render(gn, ge, { title: "Grafo del JSON-LD", desc: gn.length + " nodos y " + ge.length + " relaciones. Las referencias sin definición aparecen entre signos de interrogación. La tabla siguiente contiene la misma información.", highlight: hi });
  }
  function nodeTableHTML(m) {
    return '<div class="table-wrap" tabindex="0"><table class="jl-nodes"><thead><tr><th scope="col">Nodo</th><th scope="col">@id</th><th scope="col">Referencias a otros nodos</th></tr></thead><tbody>' +
      m.nodes.map(function (n) {
        var out = m.edges.filter(function (e) { return e.s === n.key; }).map(function (e) { var t = m.byKey[e.t]; return esc(e.label) + " → " + esc(t ? shortLabel(t) : e.t + " (sin definir)") + (e.nested ? " <span class=\"small\">(anidado)</span>" : ""); });
        return "<tr><td>" + esc(shortLabel(n)) + "</td><td class=\"mono small\">" + esc(n.id || "nodo en blanco") + "</td><td>" + (out.join("<br>") || "—") + "</td></tr>";
      }).join("") + "</tbody></table></div>";
  }

  window.GeoJSONLD = { parseJSON: parseJSON, extract: extract, check: check, generate: generate, stringify: stringify, family: family, knownType: knownType, isA: isA, propAllowed: propAllowed, slug: slug, reportHTML: reportHTML, graphElement: graphElement, nodeTableHTML: nodeTableHTML, esc: esc, shortLabel: shortLabel, PRESETS: PRESETS };
})();
