const experiences = [
  {
    id: "dinner",
    category: "堂食",
    title: "一张舒服的晚餐桌",
    short: "适合两个人慢慢吃饭，把今天重新说一遍。",
    image: "./assets/photos/cafe-people.jpg",
    detailImage: "./assets/photos/dining-room.jpg",
    price: "¥398 双人",
    time: "今晚 19:30",
    distance: "约 1.8km",
    rating: "4.9 / 2,318 条评价",
    copy: "先看灯光、桌距、营业时间和取消规则。用户要相信这里真的能坐下，而不是只看到一张套餐券。",
    trust: [
      ["地址", "梧桐路 19 号 2 层，电梯上楼后左转。"],
      ["营业时间", "11:30-23:00，20:30 后仅保留轻食和酒水。"],
      ["包含", "双人主菜、饮品、桌边服务和到店提醒。"],
      ["取消规则", "到店前 2 小时可取消；迟到 15 分钟后需重新确认座位。"]
    ]
  },
  {
    id: "karaoke",
    category: "唱K",
    title: "把压力唱出去",
    short: "适合朋友局、加班后的松弛、想热闹一下的人。",
    image: "./assets/photos/karaoke-sign.jpg",
    detailImage: "./assets/photos/karaoke-sign.jpg",
    price: "¥268 小包",
    time: "今晚 21:00",
    distance: "约 2.2km",
    rating: "4.8 / 1,406 条评价",
    copy: "唱K要先看到真实入口、夜间氛围、可用时段和包厢规则。它卖的是释放，不是一个按钮。",
    trust: [
      ["地址", "霓虹街 6 号，主入口在街角橙色招牌下。"],
      ["营业时间", "18:00-02:00，23:00 后按夜间规则计时。"],
      ["包含", "2 小时小包、基础麦克风、到店提醒和规则卡。"],
      ["取消规则", "高峰时段需提前 4 小时改期；不承诺真实留房。"]
    ]
  },
  {
    id: "spa",
    category: "放松",
    title: "找个房间慢下来",
    short: "适合身体累、情绪紧、需要安静恢复的人。",
    image: "./assets/photos/spa-room.jpg",
    detailImage: "./assets/photos/spa-room.jpg",
    price: "¥198 60分钟",
    time: "今日可约",
    distance: "约 3.1km",
    rating: "4.7 / 968 条评价",
    copy: "放松类先讲干净度、房间状态、服务时长和禁忌提醒。安全感比刺激感更重要。",
    trust: [
      ["地址", "静安生活街 88 号 5 层，前台核对体验卡。"],
      ["营业时间", "10:00-23:30，22:30 后只接短时段服务。"],
      ["包含", "60 分钟放松护理、休息区茶水和到店提醒。"],
      ["取消规则", "到店前 2 小时可取消；健康禁忌需先看说明。"]
    ]
  },
  {
    id: "supply",
    category: "补给",
    title: "下楼吃点热的",
    short: "外卖、水果、夜宵只做补给，不抢首屏主线。",
    image: "./assets/photos/night-market.jpg",
    detailImage: "./assets/photos/outdoor-dining.jpg",
    price: "¥39 起",
    time: "45 分钟内",
    distance: "约 900m",
    rating: "4.6 / 721 条评价",
    copy: "补给类承接即时需求：距离、营业、预计时长和售后边界必须清楚，但不把页面做成货架。",
    trust: [
      ["地址", "附近夜市与自取点，仅展示内部样例。"],
      ["营业时间", "18:00-24:00，雨天时段可能调整。"],
      ["包含", "热食、鲜切水果、到店或自取提醒。"],
      ["取消规则", "不接真实库存和配送；正式上线前需商户规则。"]
    ]
  }
];

const answers = {
  reserve: "当前页面只能生成本地体验卡。它不联系商户、不锁库存、不写后台；真实预约需要后续接入商户规则、客服确认和明鉴复验。",
  cancel: "取消规则必须在详情页前置展示。用户先看到时限、迟到处理、改期方式和客服边界，再决定是否继续。",
  paylater: "这里不做金融化表达。页面只表达先看场地、先理解规则、先生成体验卡；真实支付、额度、授信、扣款和结算都不在本页执行。"
};

let selectedId = "dinner";
let tickets = [];
let toastTimer = null;

const byId = (id) => document.getElementById(id);

function moneySafeId() {
  const stamp = Date.now().toString().slice(-6);
  return `QX-V2-${stamp}`;
}

function activeExperience() {
  return experiences.find((item) => item.id === selectedId) || experiences[0];
}

function renderGrid() {
  byId("experienceGrid").innerHTML = experiences
    .map(
      (item) => `
        <article class="experience-card ${item.id === selectedId ? "is-active" : ""}">
          <button type="button" data-experience="${item.id}" aria-label="选择${item.title}">
            <img src="${item.image}" alt="${item.title}真实场地照片" />
            <div class="card-copy">
              <div class="meta-line">
                <span>${item.category}</span>
                <span>${item.time}</span>
              </div>
              <h3>${item.title}</h3>
              <p>${item.short}</p>
              <div class="meta-line">
                <span>${item.price}</span>
                <span>${item.distance}</span>
              </div>
            </div>
          </button>
        </article>
      `
    )
    .join("");
}

function renderDetail() {
  const item = activeExperience();
  byId("detailPhoto").src = item.detailImage;
  byId("detailPhoto").alt = `${item.title}真实场地照片`;
  byId("detailCategory").textContent = item.category;
  byId("detailTitle").textContent = item.title;
  byId("detailCopy").textContent = item.copy;
  byId("decisionRow").innerHTML = [item.price, item.time, item.distance, item.rating]
    .map((value) => `<span>${value}</span>`)
    .join("");
  byId("trustList").innerHTML = item.trust
    .map(([label, value]) => `<div class="trust-item"><strong>${label}</strong><span>${value}</span></div>`)
    .join("");
}

function renderTickets() {
  if (!tickets.length) {
    byId("ticketStack").innerHTML = '<span class="empty-ticket">还没有体验卡。</span>';
    return;
  }
  byId("ticketStack").innerHTML = tickets
    .map(
      (ticket) => `
        <article class="ticket-card">
          <small>${ticket.id}</small>
          <h3>${ticket.title}</h3>
          <p>${ticket.time} · ${ticket.price} · ${ticket.distance}</p>
          <small>内部演示卡：不产生真实预约、支付、扣款、核销或售后。</small>
        </article>
      `
    )
    .join("");
}

function selectExperience(id, shouldScroll = true) {
  selectedId = id;
  window.history.replaceState(null, "", `#${id}`);
  renderGrid();
  renderDetail();
  if (shouldScroll) {
    byId("detail").scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function createTicket() {
  const item = activeExperience();
  tickets = [
    {
      id: moneySafeId(),
      title: item.title,
      time: item.time,
      price: item.price,
      distance: item.distance
    },
    ...tickets
  ].slice(0, 3);
  renderTickets();
  showToast("已生成本地体验卡，未写入后台");
  byId("ticket").scrollIntoView({ behavior: "smooth", block: "start" });
}

function showToast(message) {
  const toast = byId("toast");
  toast.textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2200);
}

function bindEvents() {
  document.addEventListener("click", (event) => {
    const experienceButton = event.target.closest("[data-experience]");
    if (experienceButton) {
      selectExperience(experienceButton.dataset.experience);
      return;
    }

    const scrollButton = event.target.closest("[data-scroll]");
    if (scrollButton) {
      byId(scrollButton.dataset.scroll)?.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }

    const question = event.target.closest("[data-question]");
    if (question) {
      byId("supportAnswer").textContent = answers[question.dataset.question] || "这类问题需要客服人工确认。";
    }
  });

  byId("createTicket").addEventListener("click", createTicket);
}

function boot() {
  const hashId = window.location.hash.replace("#", "");
  if (experiences.some((item) => item.id === hashId)) {
    selectedId = hashId;
  }
  renderGrid();
  renderDetail();
  renderTickets();
  bindEvents();
}

boot();
