      const EXERCICIOS_DB = [
        // ================= PEITO =================
        {
          nome: "Supino Reto (Barra)",
          primario: ["Peito"],
          secundario: ["Tríceps", "Ombro"],
        },
        {
          nome: "Supino Reto (Halteres)",
          primario: ["Peito"],
          secundario: ["Tríceps", "Ombro"],
        },
        {
          nome: "Supino Inclinado (Barra)",
          primario: ["Peito"],
          secundario: ["Ombro", "Tríceps"],
        },
        {
          nome: "Supino Inclinado (Halteres)",
          primario: ["Peito"],
          secundario: ["Ombro", "Tríceps"],
        },
        {
          nome: "Supino Declinado",
          primario: ["Peito"],
          secundario: ["Tríceps", "Ombro"],
        },
        {
          nome: "Supino Máquina (Articulado)",
          primario: ["Peito"],
          secundario: ["Tríceps", "Ombro"],
        },
        {
          nome: "Crucifixo (Halteres)",
          primario: ["Peito"],
          secundario: ["Ombro"],
        },
        {
          nome: "Crucifixo (Crossover)",
          primario: ["Peito"],
          secundario: ["Ombro"],
        },
        {
          nome: "Crucifixo (Peck Deck)",
          primario: ["Peito"],
          secundario: ["Ombro"],
        },
        {
          nome: "Crossover (Polia Alta / Média / Baixa)",
          primario: ["Peito"],
          secundario: ["Ombro"],
        },
        {
          nome: "Paralelas (Foco Peito)",
          primario: ["Peito"],
          secundario: ["Tríceps", "Ombro"],
        },
        {
          nome: "Flexão de Braço",
          primario: ["Peito"],
          secundario: ["Tríceps", "Ombro"],
        },

        // ================= COSTAS =================
        {
          nome: "Puxada Frontal (Pulley Aberto)",
          primario: ["Costas"],
          secundario: ["Bíceps", "Ombro"],
        },
        {
          nome: "Puxada Triângulo / Supinada",
          primario: ["Costas"],
          secundario: ["Bíceps"],
        },
        {
          nome: "Barra Fixa (Pronada / Supinada)",
          primario: ["Costas"],
          secundario: ["Bíceps", "Ombro"],
        },
        {
          nome: "Remada Curvada (Barra)",
          primario: ["Costas"],
          secundario: ["Bíceps", "Ombro"],
        },
        {
          nome: "Remada Unilateral (Serrote)",
          primario: ["Costas"],
          secundario: ["Bíceps", "Ombro"],
        },
        {
          nome: "Remada Baixa (Polia / Triângulo)",
          primario: ["Costas"],
          secundario: ["Bíceps", "Ombro"],
        },
        {
          nome: "Remada Cavalinho",
          primario: ["Costas"],
          secundario: ["Bíceps", "Ombro"],
        },
        {
          nome: "Remada Máquina (Apoio no Peito)",
          primario: ["Costas"],
          secundario: ["Bíceps", "Ombro"],
        },
        {
          nome: "Pulldown (Barra)",
          primario: ["Costas"],
          secundario: ["Tríceps"],
        },
        {
          nome: "Pulldown (Corda)",
          primario: ["Costas"],
          secundario: ["Tríceps"],
        },
        {
          nome: "Encolhimento (Trapézios)",
          primario: ["Costas"],
          secundario: [],
        },
        {
          nome: "Serrote",
          primario: ["Costas"],
          secundario: ["Bíceps", "Ombro"],
        },

        // ================= OMBROS =================
        {
          nome: "Desenvolvimento (Halteres)",
          primario: ["Ombro (Anterior)"],
          secundario: ["Tríceps", "Ombro"],
        },
        {
          nome: "Desenvolvimento (Barra)",
          primario: ["Ombro (Anterior)"],
          secundario: ["Tríceps", "Ombro"],
        },
        {
          nome: "Desenvolvimento Máquina",
          primario: ["Ombro (Anterior)"],
          secundario: ["Tríceps", "Ombro"],
        },
        {
          nome: "Elevação Lateral",
          primario: ["Ombro (Lateral)"],
          secundario: [],
        },
        {
          nome: "Elevação Frontal",
          primario: ["Ombro (Anterior)"],
          secundario: [],
        },
        {
          nome: "Crucifixo Invertido",
          primario: ["Ombro (Posterior)"],
          secundario: ["Costas"],
        },
        {
          nome: "Face Pull (Corda)",
          primario: ["Ombro (Posterior)"],
          secundario: ["Costas"],
        },
        {
          nome: "Remada Alta",
          primario: ["Ombro (Lateral)"],
          secundario: ["Costas", "Bíceps"],
        },

        // ================= BÍCEPS =================
        { nome: "Rosca Direta (Barra)", primario: ["Bíceps"], secundario: [] },
        {
          nome: "Rosca Direta (Halteres)",
          primario: ["Bíceps"],
          secundario: [],
        },
        {
          nome: "Rosca Alternada (Halteres)",
          primario: ["Bíceps"],
          secundario: [],
        },
        { nome: "Rosca Scott", primario: ["Bíceps"], secundario: [] },
        {
          nome: "Rosca Inclinada (Banco 45°)",
          primario: ["Bíceps"],
          secundario: [],
        },
        { nome: "Martelo", primario: ["Bíceps"], secundario: [] },
        { nome: "Rosca Concentrada", primario: ["Bíceps"], secundario: [] },

        // ================= TRÍCEPS =================
        {
          nome: "Tríceps Pulley (Barra)",
          primario: ["Tríceps"],
          secundario: [],
        },
        {
          nome: "Tríceps Pulley (Corda)",
          primario: ["Tríceps"],
          secundario: [],
        },
        {
          nome: "Tríceps Testa (Barra W)",
          primario: ["Tríceps"],
          secundario: [],
        },
        {
          nome: "Tríceps Testa (Halteres)",
          primario: ["Tríceps"],
          secundario: [],
        },
        {
          nome: "Tríceps Testa (Corda)",
          primario: ["Tríceps"],
          secundario: [],
        },
        {
          nome: "Tríceps Francês (Halter)",
          primario: ["Tríceps"],
          secundario: [],
        },
        {
          nome: "Tríceps Francês (Corda)",
          primario: ["Tríceps"],
          secundario: [],
        },
        {
          nome: "Tríceps Francês (Barra)",
          primario: ["Tríceps"],
          secundario: [],
        },
        {
          nome: "Supino Fechado",
          primario: ["Tríceps"],
          secundario: ["Peito", "Ombro"],
        },
        {
          nome: "Mergulho no Banco / Paralelas (Foco Tríceps)",
          primario: ["Tríceps"],
          secundario: ["Peito", "Ombro (Anterior)"],
        },

        // ================= PERNAS (QUADRÍCEPS, POSTERIOR, GLÚTEO, PANTURRILHA) =================
        {
          nome: "Agachamento Livre (Barra)",
          primario: ["Quadríceps"],
          secundario: ["Glúteos", "Posterior de Coxa"],
        },
        {
          nome: "Agachamento Hack / Smith",
          primario: ["Quadríceps"],
          secundario: ["Glúteos"],
        },
        {
          nome: "Levantamento Terra",
          primario: ["Posterior de Coxa"],
          secundario: ["Glúteos", "Quadríceps"],
        },
        {
          nome: "Leg Press",
          primario: ["Quadríceps"],
          secundario: ["Glúteos"],
        },
        { nome: "Cadeira Extensora", primario: ["Quadríceps"], secundario: [] },
        {
          nome: "Afundo / Búlgaro",
          primario: ["Quadríceps", "Glúteos"],
          secundario: ["Posterior de Coxa"],
        },
        {
          nome: "Stiff (Barra)",
          primario: ["Posterior de Coxa"],
          secundario: ["Glúteos", "Costas"],
        },
        {
          nome: "Stiff (Halteres)",
          primario: ["Posterior de Coxa"],
          secundario: ["Glúteos", "Costas"],
        },
        {
          nome: "Levantamento Terra Romeno (RDL)",
          primario: ["Posterior de Coxa"],
          secundario: ["Glúteos", "Costas"],
        },
        {
          nome: "Mesa Flexora",
          primario: ["Posterior de Coxa"],
          secundario: [],
        },
        {
          nome: "Cadeira Flexora",
          primario: ["Posterior de Coxa"],
          secundario: [],
        },
        {
          nome: "Elevação Pélvica",
          primario: ["Glúteos"],
          secundario: ["Posterior de Coxa"],
        },
        { nome: "Cadeira Abdutora", primario: ["Glúteos"], secundario: [] },
        {
          nome: "Cadeira Adutora",
          primario: ["Quadríceps"],
          secundario: ["Glúteos"],
        },
        {
          nome: "Panturrilha em Pé (Gêmeos)",
          primario: ["Panturrilha"],
          secundario: [],
        },
        {
          nome: "Panturrilha Sentado (Sóleo)",
          primario: ["Panturrilha"],
          secundario: [],
        },
        {
          nome: "Panturrilha Unilateral",
          primario: ["Panturrilha"],
          secundario: [],
        },

        // ================= ABDÔMEN =================
        { nome: "Abdominal Supra", primario: ["Abdômen"], secundario: [] },
        {
          nome: "Abdominal Infra (Elevação de Pernas)",
          primario: ["Abdômen"],
          secundario: [],
        },
        { nome: "Prancha Isométrica", primario: ["Abdômen"], secundario: [] },
      ];
      const K = "treino-v1",
        G = [
          "Peito",
          "Costas",
          "Ombro",
          "Bíceps",
          "Tríceps",
          "Quadríceps",
          "Posterior de Coxa",
          "Glúteos",
          "Panturrilha",
          "Abdômen",
        ];
      const freshState = () => ({
        blocks: { Push: [], Pull: [], Leg: [] },
        sessions: [],
        draft: {},
      });
      let S = freshState();
      const norm = () => {
        S.draft = S.draft || {};
        S.cfg = S.cfg || { sec: 3 };
        delete S.timer;
      };

      /* ===== Armazenamento: IndexedDB, com migração automática do localStorage =====
         Stores: "kv" (chave "meta": blocos, rascunho, configurações) e
         "sessions" (um registro por treino salvo, id = "data|bloco").
         O localStorage (chave K) só é lido na primeira vez, para migrar, e
         é mantido como cópia de segurança. Se o IndexedDB não estiver
         disponível, o app continua usando o localStorage. */
      const DBN = "treino";
      let db = null,
        useLS = false,
        ready = false;
      const reqP = (r) =>
        new Promise((ok, no) => {
          r.onsuccess = () => ok(r.result);
          r.onerror = () => no(r.error);
        });
      const txDone = (t) =>
        new Promise((ok, no) => {
          t.oncomplete = () => ok();
          t.onerror = () => no(t.error);
          t.onabort = () => no(t.error || new Error("abortado"));
        });
      const openDB = () =>
        new Promise((ok, no) => {
          const r = indexedDB.open(DBN, 1);
          r.onupgradeneeded = () => {
            r.result.createObjectStore("kv");
            r.result.createObjectStore("sessions", { keyPath: "id" });
          };
          r.onsuccess = () => ok(r.result);
          r.onerror = () => no(r.error);
          r.onblocked = () => no(new Error("bloqueado"));
        });
      const withTimeout = (p, ms) =>
        Promise.race([
          p,
          new Promise((_, no) =>
            setTimeout(() => no(new Error("tempo esgotado")), ms),
          ),
        ]);
      const sid = (s) => s.date + "|" + s.block,
        metaOf = (o) => ({
          blocks: o.blocks,
          draft: o.draft || {},
          cfg: o.cfg,
          lastExport: o.lastExport,
        });
      async function writeAll(o) {
        const t = db.transaction(["kv", "sessions"], "readwrite"),
          ss = t.objectStore("sessions");
        ss.clear();
        (o.sessions || []).forEach((x) => ss.put({ ...x, id: sid(x) }));
        t.objectStore("kv").put(metaOf(o), "meta");
        await txDone(t);
      }
      async function wipe() {
        const t = db.transaction(["kv", "sessions"], "readwrite");
        t.objectStore("kv").clear();
        t.objectStore("sessions").clear();
        await txDone(t);
      }
      async function readAll() {
        const t = db.transaction(["kv", "sessions"], "readonly"),
          rm = t.objectStore("kv").get("meta"),
          rs = t.objectStore("sessions").getAll();
        const [meta, ss] = await Promise.all([reqP(rm), reqP(rs)]);
        return meta
          ? { ...meta, sessions: ss.map(({ id, ...x }) => x) }
          : null;
      }
      async function loadState() {
        db = await withTimeout(openDB(), 5000);
        const cur = await readAll();
        if (cur) return cur;
        let old = null;
        try {
          old = JSON.parse(localStorage.getItem(K));
        } catch (e) {}
        if (!old || !old.blocks) return null;
        old.sessions = old.sessions || [];
        try {
          await writeAll(old);
          const chk = await readAll();
          if (
            !chk ||
            chk.sessions.length !== new Set(old.sessions.map(sid)).size ||
            JSON.stringify(chk.blocks) !== JSON.stringify(old.blocks)
          )
            throw new Error("verificação da migração falhou");
          return chk;
        } catch (e) {
          try {
            await wipe();
          } catch (_) {}
          throw e;
        }
      }
      let dMeta = false,
        dFull = false,
        dSes = new Map(),
        tmr = 0;
      const sched = () => {
          clearTimeout(tmr);
          tmr = setTimeout(flush, 200);
        },
        save = () => {
          if (!ready) return;
          dMeta = true;
          sched();
        },
        saveSession = (x) => {
          dSes.set(sid(x), x);
          sched();
        },
        delSession = (d, b) => {
          dSes.set(d + "|" + b, null);
          sched();
        },
        saveAll = () => {
          dFull = true;
          sched();
        };
      async function flush() {
        clearTimeout(tmr);
        if (!ready || (!dMeta && !dFull && !dSes.size)) return;
        const m = dMeta,
          f = dFull,
          ds = [...dSes];
        dMeta = dFull = false;
        dSes = new Map();
        try {
          if (useLS) localStorage.setItem(K, JSON.stringify(S));
          else if (f) await writeAll(S);
          else {
            const t = db.transaction(["kv", "sessions"], "readwrite"),
              ss = t.objectStore("sessions");
            if (m) t.objectStore("kv").put(metaOf(S), "meta");
            ds.forEach(([id, x]) =>
              x ? ss.put({ ...x, id }) : ss.delete(id),
            );
            await txDone(t);
          }
        } catch (e) {
          dMeta = dMeta || m;
          dFull = dFull || f;
          ds.forEach(([id, x]) => {
            if (!dSes.has(id)) dSes.set(id, x);
          });
          alert("Não foi possível salvar no aparelho.");
        }
      }
      document.addEventListener("visibilitychange", () => {
        if (document.visibilityState === "hidden") flush();
      });
      addEventListener("pagehide", flush);
      async function boot() {
        let st = null;
        try {
          st = await loadState();
          try {
            localStorage.setItem("treino-idb", "1");
          } catch (_) {}
        } catch (e) {
          let usaIDB = false;
          try {
            usaIDB = !!localStorage.getItem("treino-idb");
          } catch (_) {}
          if (usaIDB) {
            // o IndexedDB é a fonte dos dados; a cópia do localStorage está
            // desatualizada, então não gravamos nada por cima.
            $("#app").innerHTML =
              '<p class="empty">Não foi possível abrir o armazenamento do app.<br>Feche e abra o app novamente. Seus dados continuam salvos.</p>';
            return;
          }
          useLS = true;
          try {
            st = JSON.parse(localStorage.getItem(K));
          } catch (_) {}
        }
        S = st && st.blocks ? st : freshState();
        S.sessions = S.sessions || [];
        norm();
        try {
          localStorage.removeItem("treino-tm");
        } catch (e) {}
        block = Object.keys(S.blocks)[0];
        ready = true;
        render();
      }
      const $ = (s) => document.querySelector(s),
        esc = (s) =>
          String(s).replace(
            /[&<>"]/g,
            (c) =>
              ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c],
          );
      const today = () =>
        new Date(Date.now() - new Date().getTimezoneOffset() * 6e4)
          .toISOString()
          .slice(0, 10);
      const dm = (d) => d.slice(8) + "/" + d.slice(5, 7),
        dmy = (d) => dm(d) + "/" + d.slice(0, 4);
      let tab = "treino",
        sub = "t",
        block = Object.keys(S.blocks)[0],
        date = today(),
        anM = "ex",
        anB = "*";
      const vol = (s) =>
          (s || []).reduce((a, [w, r]) => a + (+w || 0) * (+r || 0), 0),
        fmt = (n) => Math.round(n * 100) / 100,
        dk = () => block + "|" + date;
      function last(name) {
        return S.sessions
          .filter((x) => x.block === block && x.date < date && x.entries[name])
          .sort((a, b) => (b.date < a.date ? -1 : 1))[0];
      }
      function toast(m) {
        const t = $("#t");
        t.textContent = m;
        t.classList.add("on");
        setTimeout(() => t.classList.remove("on"), 1800);
      }
      const fold = (x) =>
          String(x)
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .toLowerCase(),
        uniq = (a) => [...new Set(a)];
      const DBM = {};
      EXERCICIOS_DB.forEach((x) => (DBM[x.nome] = x));
      const ng = (g) => {
        g = String(g)
          .replace(/\s*\(.*\)/, "")
          .trim();
        const a = fold(g) === "gluteo" ? "gluteos" : fold(g);
        return G.find((x) => fold(x) === a) || g;
      };
      function info(n, s) {
        const d = DBM[n];
        let P, Q;
        if (d && Array.isArray(d.primario)) {
          P = uniq(d.primario.map(ng));
          Q = uniq((d.secundario || []).map(ng)).filter((x) => !P.includes(x));
        } else {
          let g = "";
          for (const b in S.blocks) {
            const x = S.blocks[b].find((e) => e.name === n);
            if (x && x.g) {
              g = x.g;
              break;
            }
          }
          g = g || (s && s.g && s.g[n]) || "";
          P = [g ? ng(g) : "Sem grupo"];
          Q = [];
        }
        return { P, Q };
      }
      function wts(n, s) {
        const i = info(n, s),
          o = {};
        i.P.forEach((g) => (o[g] = 1));
        i.Q.forEach((g) => (o[g] = 1 / S.cfg.sec));
        return o;
      }
      const gopts = (v) =>
        '<option value="">Grupo muscular</option>' +
        G.map((g) => `<option${g === v ? " selected" : ""}>${g}</option>`).join(
          "",
        );
      /* views */
      function render() {
        if (!ready) return;
        if (!S.blocks[block]) block = Object.keys(S.blocks)[0];
        document
          .querySelectorAll("nav button")
          .forEach((b) => b.classList.toggle("on", b.dataset.t === tab));
        $("#app").innerHTML =
          tab === "treino"
            ? vSeg() + (sub === "t" ? vTreino() : vEx())
            : tab === "an"
              ? vAn()
              : vConta();
      }
      const vSeg = () =>
        `<div class="seg"><button data-a="sub" data-v="t" class="${sub === "t" ? "on" : ""}">Treino</button><button data-a="sub" data-v="e" class="${sub === "e" ? "on" : ""}">Exercícios</button></div>`;
      function vTreino() {
        const bl = Object.keys(S.blocks),
          exs = S.blocks[block] || [],
          d = S.draft[dk()] || {};
        let h = `<div class="row"><select id="blk" style="flex:1">${bl.map((b) => `<option ${b === block ? "selected" : ""}>${esc(b)}</option>`).join("")}</select><input type="date" id="dt" value="${date}"></div>`;
        if (!exs.length)
          return (
            h +
            `<p class="empty">Nenhum exercício em ${esc(block)}.<br>Adicione em Exercícios.</p>`
          );
        for (const e of exs) {
          const l = last(e.name),
            ls = l ? l.entries[e.name] : [];
          h += `<section class="ex"><header><span><b>${esc(e.name)}</b> <span class="mu">${esc(info(e.name).P.join(", "))}</span></span><span class="v" data-v="${esc(e.name)}">${fmt(vol(d[e.name]))}</span></header>`;
          if (l)
            h += `<div class="mu">Último (${dm(l.date)}): volume ${fmt(vol(ls))}</div>`;
          for (let i = 0; i < e.sets; i++) {
            const c = (d[e.name] || [])[i] || [],
              p = ls[i] || [];
            h += `<div class="set"><span>${i + 1}</span><input type="number" inputmode="decimal" step="any" placeholder="${p[0] ?? "kg"}" value="${c[0] ?? ""}" data-n="${esc(e.name)}" data-i="${i}" data-k="0"><input type="number" inputmode="numeric" placeholder="${p[1] ?? "reps"}" value="${c[1] ?? ""}" data-n="${esc(e.name)}" data-i="${i}" data-k="1"></div>`;
          }
          h += "</section>";
        }
        return (
          h +
          `<button class="b" style="width:100%" data-a="fin">Salvar treino</button>`
        );
      }
      function vEx() {
        let h = "";
        for (const b in S.blocks) {
          h += `<h2 class="row" style="justify-content:space-between">${esc(b)}<button class="b g" data-a="delb" data-b="${esc(b)}">Excluir bloco</button></h2>`;
          S.blocks[b].forEach((e, i) => {
            const d = DBM[e.name],
              f = info(e.name);
            h +=
              `<div class="ex" data-b="${esc(b)}" data-i="${i}"><header><b>${esc(e.name)}</b><button class="b g" data-a="dele" style="padding:6px 10px">✕</button></header>` +
              (d
                ? `<div class="mu">${esc(f.P.join(", "))}${f.Q.length ? " · secundários: " + esc(f.Q.join(", ")) : ""}</div>`
                : `<select data-c="grp" style="width:100%">${gopts(e.g ? ng(e.g) : "")}</select>`) +
              `<div class="row" style="margin-top:6px"><span class="mu">Séries</span><input data-c="sets" type="number" inputmode="numeric" min="1" value="${e.sets}" style="width:70px"></div></div>`;
          });
          h += `<div class="ex add" data-b="${esc(b)}"><input data-f="q" placeholder="Buscar exercício (ex.: sup)" autocomplete="off" style="width:100%"><div class="res"></div><div class="row" style="margin-top:6px"><span class="mu">Séries</span><input data-f="s" type="number" inputmode="numeric" value="3" style="width:70px"><button class="b" data-a="adde" style="flex:1">Adicionar</button></div></div>`;
        }
        return (
          h +
          `<h2>Novo bloco (outro dia de treino)</h2><div class="row"><input data-f="nb" placeholder="Nome do bloco" style="flex:1"><button class="b" data-a="addb">Criar</button></div>`
        );
      }
      function vConta() {
        const ss = [...S.sessions].sort((a, b) => (a.date < b.date ? 1 : -1));
        return `<h2>Séries dos grupos secundários</h2><p class="mu">Cada série conta 1 série no grupo principal do exercício e esta fração em cada grupo secundário (ex.: o supino conta 1 de peito e 1/3 de tríceps e de ombro). Vale para a análise.</p>
<select data-c="sec">${[2, 3, 4].map((n) => `<option value="${n}"${S.cfg.sec === n ? " selected" : ""}>1/${n} de série</option>`).join("")}</select>
<h2>Exportar para análise no PC</h2><p class="mu">${S.sessions.length} treinos salvos. Último backup: ${S.lastExport || "nunca"}.</p>
<div class="row"><button class="b" data-a="exp" data-k="csv" style="flex:1">Exportar CSV</button><button class="b g" data-a="exp" data-k="json" style="flex:1">Backup JSON</button></div>
<h2>Restaurar backup</h2><input type="file" accept=".json" data-c="imp"><p class="mu">Restaurar substitui todos os dados do aparelho.</p>
<h2>Treinos salvos</h2>${ss.length ? ss.map((s) => `<div class="row li"><span>${dmy(s.date)}</span><b style="flex:1">${esc(s.block)}</b><span class="mu">${fmt(Object.values(s.entries).reduce((a, x) => a + vol(x), 0))}</span><button class="b g" data-a="dels" data-d="${s.date}" data-b="${esc(s.block)}" style="padding:6px 10px">✕</button></div>`).join("") : '<p class="mu">Nenhum treino salvo ainda.</p>'}`;
      }
      /* análise */
      const PAL = [
        "#f2b134",
        "#5ec4ff",
        "#ff7a8a",
        "#8be28b",
        "#c39bff",
        "#ffd36b",
        "#4fd1c5",
        "#ff9f5a",
      ];
      function chart(L, SR) {
        const W = 600,
          H = 240,
          l = 48,
          r = 12,
          t = 10,
          b = 26;
        let mx = 0;
        SR.forEach((s) =>
          s.v.forEach((v) => {
            if (v > mx) mx = v;
          }),
        );
        mx = (mx || 1) * 1.1;
        const X = (i) =>
            l +
            (L.length < 2
              ? (W - l - r) / 2
              : (i * (W - l - r)) / (L.length - 1)),
          Y = (v) => t + (1 - v / mx) * (H - t - b);
        let s = `<svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto">`;
        for (let k = 0; k <= 4; k++) {
          const v = (mx * k) / 4,
            y = Y(v);
          s += `<line x1="${l}" x2="${W - r}" y1="${y}" y2="${y}" stroke="#3a4254"/><text x="${l - 6}" y="${y + 4}" fill="#98a2b8" font-size="11" text-anchor="end">${mx < 20 ? Math.round(v * 10) / 10 : Math.round(v)}</text>`;
        }
        const st = Math.ceil(L.length / 6);
        L.forEach((d, i) => {
          if (i % st === 0)
            s += `<text x="${X(i)}" y="${H - 8}" fill="#98a2b8" font-size="11" text-anchor="middle">${d}</text>`;
        });
        s +=
          SR.map((q, k) => {
            let p = "",
              c = PAL[k % 8],
              o = "";
            q.v.forEach((v, i) => {
              if (v == null) return;
              p += (p ? "L" : "M") + X(i) + " " + Y(v);
              o += `<circle cx="${X(i)}" cy="${Y(v)}" r="3" fill="${c}"/>`;
            });
            return `<path d="${p}" fill="none" stroke="${c}" stroke-width="2"/>${o}`;
          }).join("") + "</svg>";
        return (
          s +
          '<div class="lg">' +
          SR.map(
            (q, k) =>
              `<span><i style="background:${PAL[k % 8]}"></i>${esc(q.n)}</span>`,
          ).join("") +
          "</div>"
        );
      }
      const tb = (H, Rw) =>
        `<div class="sc"><table><tr>${H.map((x) => `<th>${esc(x)}</th>`).join("")}</tr>${Rw.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</table></div>`;
      function rows() {
        const o = [];
        for (const s of S.sessions)
          for (const n in s.entries) {
            const P = info(n, s).P,
              W = wts(n, s);
            for (const [w, r] of s.entries[n])
              o.push({ d: s.date, b: s.block, n, P, W, w, r });
          }
        return o;
      }
      const wk = (d) => {
        const x = new Date(d + "T12:00:00");
        x.setDate(x.getDate() - ((x.getDay() + 6) % 7));
        return x.toISOString().slice(0, 10);
      };
      const F = [
          (w, r) => w * (1 + r / 30),
          (w, r) => (w * 36) / (37 - r),
          (w, r) => (100 * w) / (101.3 - 2.67123 * r),
        ],
        s1 = (v) => (Math.round(v * 10) / 10).toLocaleString("pt-BR"),
        f1 = (v) =>
          v.toLocaleString("pt-BR", {
            minimumFractionDigits: 1,
            maximumFractionDigits: 1,
          });
      function vAn() {
        const all = rows(),
          Rf = anB === "*" ? all : all.filter((x) => x.b === anB),
          R = anM === "bl" ? all : Rf;
        let h = `<div class="row"><select data-c="anm" style="flex:1">${[
          ["ex", "Por exercício"],
          ["bl", "Por treino"],
          ["gr", "Por grupo muscular"],
        ]
          .map(
            ([v, l]) =>
              `<option value="${v}"${v === anM ? " selected" : ""}>${l}</option>`,
          )
          .join(
            "",
          )}</select><select data-c="anb" style="flex:1"${anM === "bl" ? " disabled" : ""}><option value="*">Todos os blocos</option>${Object.keys(
          S.blocks,
        )
          .map(
            (b) => `<option${b === anB ? " selected" : ""}>${esc(b)}</option>`,
          )
          .join("")}</select></div>`;
        if (!all.length)
          return h + '<p class="empty">Salve treinos para ver a análise.</p>';
        const kf = (x) => (anM === "bl" ? x.b : x.n),
          gm = anM === "gr",
          T = {
            ex: "Volume por exercício",
            bl: "Volume por treino",
            gr: "Volume por grupo muscular (grupo principal)",
          }[anM];
        h += `<h2>${T}</h2><p class="mu">Volume = soma de carga × reps</p>`;
        if (!R.length) h += '<p class="empty">Sem dados para este filtro.</p>';
        else {
          const ds = [...new Set(R.map((x) => x.d))].sort(),
            ks = [...new Set(R.flatMap((x) => (gm ? x.P : [kf(x)])))],
            V = {};
          R.forEach((x) =>
            (gm ? x.P : [kf(x)]).forEach((k) => {
              V[k] = V[k] || {};
              V[k][x.d] =
                (V[k][x.d] || 0) + (x.w * x.r) / (gm ? x.P.length : 1);
            }),
          );
          h +=
            chart(
              ds.map(dm),
              ks.map((k) => ({ n: k, v: ds.map((d) => V[k][d] ?? null) })),
            ) +
            tb(
              ["Data", ...ks],
              ds.map((d) => [
                dm(d),
                ...ks.map((k) => (V[k][d] != null ? fmt(V[k][d]) : "")),
              ]),
            );
        }
        const W = {},
          gs = [...new Set(all.flatMap((x) => Object.keys(x.W)))].sort(
            (a, b) => ((G.indexOf(a) + 99) % 99) - ((G.indexOf(b) + 99) % 99),
          );
        all.forEach((x) => {
          const w = wk(x.d);
          W[w] = W[w] || {};
          for (const g in x.W) W[w][g] = (W[w][g] || 0) + x.W[g];
        });
        const ws = Object.keys(W).sort();
        h +=
          `<h2>Séries semanais por grupo muscular</h2><p class="mu">Séries efetivas: 1 por série no grupo principal e 1/${S.cfg.sec} em cada secundário. Semanas de segunda a domingo, todos os blocos.</p>` +
          chart(
            ws.map(dm),
            gs.map((g) => ({ n: g, v: ws.map((w) => W[w][g] ?? null) })),
          ) +
          tb(
            ["Semana de", ...gs],
            [...ws]
              .reverse()
              .map((w) => [
                dm(w),
                ...gs.map((g) => (W[w][g] != null ? s1(W[w][g]) : "")),
              ]),
          );
        const B = {};
        Rf.forEach((x) => {
          if (x.w > 0 && x.r >= 1 && x.r <= 12) {
            const q = (B[x.n] = B[x.n] || { m: [0, 0, 0], s: "", e: 0 });
            F.forEach((f, i) => {
              const v = f(x.w, x.r);
              if (v > q.m[i]) q.m[i] = v;
            });
            const e = F[0](x.w, x.r);
            if (e > q.e) {
              q.e = e;
              q.s = x.w + " × " + x.r;
            }
          }
        });
        const ns = Object.keys(B).sort();
        h +=
          `<h2>1RM estimado</h2><p class="mu">Melhor valor de cada exercício (kg). Séries com mais de 12 reps são ignoradas, pois as fórmulas perdem precisão.</p>` +
          (ns.length
            ? tb(
                ["Exercício", "Série", "Epley", "Brzycki", "Lander"],
                ns.map((n) => [n, B[n].s, ...B[n].m.map(f1)]),
              )
            : '<p class="empty">Sem séries elegíveis.</p>');
        return h;
      }
      /* ações */
      function fin() {
        const d = S.draft[dk()] || {},
          en = {},
          g = {};
        for (const e of S.blocks[block]) {
          const s = (d[e.name] || [])
            .filter(
              (x) =>
                x && x[0] !== "" && x[0] != null && x[1] !== "" && x[1] != null,
            )
            .map((x) => [+x[0], +x[1]]);
          if (s.length) {
            en[e.name] = s;
            g[e.name] = e.g || "";
          }
        }
        if (!Object.keys(en).length)
          return toast("Preencha ao menos uma série");
        S.sessions = S.sessions.filter(
          (x) => !(x.date === date && x.block === block),
        );
        const ses = { date, block, entries: en, g };
        S.sessions.push(ses);
        delete S.draft[dk()];
        saveSession(ses);
        save();
        toast("Treino salvo");
        render();
      }
      async function out(name, type, text) {
        const f = new File([text], name, { type });
        try {
          if (navigator.canShare && navigator.canShare({ files: [f] })) {
            await navigator.share({ files: [f] });
            return true;
          }
        } catch (e) {
          if (e.name === "AbortError") return false;
        }
        const a = document.createElement("a");
        a.href = URL.createObjectURL(f);
        a.download = name;
        a.click();
        return true;
      }
      async function exp(k) {
        const day = today();
        let ok;
        if (k === "json")
          ok = await out(
            `treino-backup-${day}.json`,
            "application/json",
            JSON.stringify(S),
          );
        else {
          const q = (s) => '"' + String(s).replace(/"/g, '""') + '"',
            L = [
              "data,bloco,exercicio,serie,carga,reps,volume,grupo,secundarios",
            ];
          [...S.sessions]
            .sort((a, b) => (a.date < b.date ? -1 : 1))
            .forEach((x) => {
              for (const n in x.entries)
                x.entries[n].forEach(([w, r], i) =>
                  L.push(
                    [
                      x.date,
                      q(x.block),
                      q(n),
                      i + 1,
                      w,
                      r,
                      w * r,
                      q(info(n, x).P.join("/")),
                      q(info(n, x).Q.join("/")),
                    ].join(","),
                  ),
                );
            });
          ok = await out(`treino-${day}.csv`, "text/csv", L.join("\n"));
        }
        if (ok) {
          S.lastExport = day;
          save();
          render();
        }
      }
      function imp(f) {
        if (!f) return;
        f.text().then((t) => {
          try {
            const o = JSON.parse(t);
            if (!o.blocks || !o.sessions) throw 0;
            if (confirm("Substituir todos os dados atuais?")) {
              S = o;
              norm();
              saveAll();
              block = Object.keys(S.blocks)[0];
              render();
              toast("Backup restaurado");
            }
          } catch (e) {
            alert("Arquivo inválido.");
          }
        });
      }
      document.addEventListener("click", (e) => {
        const t = e.target.closest("[data-a]");
        if (!t) return;
        const a = t.dataset.a,
          c = t.closest("[data-b]"),
          b = c && c.dataset.b;
        if (a === "sub") {
          sub = t.dataset.v;
          render();
        } else if (a === "fin") fin();
        else if (a === "exp") exp(t.dataset.k);
        else if (a === "dele") {
          const i = +c.dataset.i;
          if (confirm("Remover exercício? O histórico dele continua salvo.")) {
            S.blocks[b].splice(i, 1);
            save();
            render();
          }
        } else if (a === "delb") {
          if (Object.keys(S.blocks).length < 2)
            return toast("Mantenha ao menos um bloco");
          if (
            confirm(
              'Excluir o bloco "' +
                t.dataset.b +
                '" e a lista de exercícios dele? Os treinos já salvos continuam nos backups.',
            )
          ) {
            delete S.blocks[t.dataset.b];
            save();
            render();
          }
        } else if (a === "pick") {
          const n = t.dataset.n,
            ad = t.closest(".add"),
            f = info(n);
          ad.querySelector("[data-f=q]").value = n;
          ad.querySelector(".res").innerHTML =
            `<div class="mu" style="margin-top:6px">Principal: ${esc(f.P.join(", "))}${f.Q.length ? " · secundários: " + esc(f.Q.join(", ")) : ""}</div>`;
        } else if (a === "adde") {
          const n = c.querySelector("[data-f=q]").value.trim(),
            s = Math.max(1, +c.querySelector("[data-f=s]").value || 3);
          if (!DBM[n]) return toast("Escolha um exercício da lista");
          if (S.blocks[b].some((x) => x.name === n))
            return toast("Já existe neste bloco");
          S.blocks[b].push({ name: n, sets: s });
          save();
          render();
        } else if (a === "addb") {
          const n = $("[data-f=nb]").value.trim();
          if (n && !S.blocks[n]) {
            S.blocks[n] = [];
            save();
            render();
          }
        } else if (a === "dels") {
          if (
            confirm(
              "Excluir o treino de " +
                dmy(t.dataset.d) +
                " (" +
                t.dataset.b +
                ")?",
            )
          ) {
            S.sessions = S.sessions.filter(
              (x) => !(x.date === t.dataset.d && x.block === t.dataset.b),
            );
            delSession(t.dataset.d, t.dataset.b);
            save();
            render();
          }
        }
      });
      document.addEventListener("change", (e) => {
        const t = e.target,
          c = t.dataset.c;
        if (!c) return;
        const cd = t.closest("[data-i]"),
          b = cd && cd.dataset.b,
          i = cd && +cd.dataset.i;
        if (c === "sets") {
          S.blocks[b][i].sets = Math.max(1, +t.value || 1);
          save();
        } else if (c === "grp") {
          S.blocks[b][i].g = t.value;
          save();
        } else if (c === "sec") {
          S.cfg.sec = +t.value || 3;
          save();
        } else if (c === "anm") {
          anM = t.value;
          render();
        } else if (c === "anb") {
          anB = t.value;
          render();
        } else if (c === "imp") imp(t.files[0]);
      });
      document.addEventListener("input", (e) => {
        const t = e.target;
        if (t.id === "blk") {
          block = t.value;
          render();
        } else if (t.id === "dt" && t.value) {
          date = t.value;
          render();
        } else if (t.dataset.f === "q") {
          const q = fold(t.value).split(/\s+/).filter(Boolean),
            r = t.closest(".add").querySelector(".res");
          r.innerHTML = q.length
            ? EXERCICIOS_DB.filter((x) => {
                const f = fold(x.nome);
                return q.every((w) => f.includes(w));
              })
                .map(
                  (x) =>
                    `<button class="opt" data-a="pick" data-n="${esc(x.nome)}">${esc(x.nome)} <span class="mu">${esc(info(x.nome).P.join(", "))}</span></button>`,
                )
                .join("") || '<div class="mu">Nenhum exercício encontrado</div>'
            : "";
        } else if (t.dataset.n !== undefined) {
          const d = (S.draft[dk()] = S.draft[dk()] || {}),
            a = (d[t.dataset.n] = d[t.dataset.n] || []),
            i = +t.dataset.i;
          a[i] = a[i] || ["", ""];
          a[i][+t.dataset.k] = t.value;
          save();
          const el = [...document.querySelectorAll(".v[data-v]")].find(
            (x) => x.dataset.v === t.dataset.n,
          );
          if (el) el.textContent = fmt(vol(a));
        }
      });
      document.querySelectorAll("nav button").forEach(
        (b) =>
          (b.onclick = () => {
            tab = b.dataset.t;
            render();
          }),
      );
      try {
        navigator.storage &&
          navigator.storage.persist &&
          navigator.storage.persist();
      } catch (e) {}
      if ("serviceWorker" in navigator)
        navigator.serviceWorker.register("sw.js").catch(() => {});
      boot();
