"use client";

import { FormEvent, useEffect, useState } from "react";
import Image from "next/image";

const environmentSlides = [
  {
    image: "/assets/store/reception.png",
    alt: "高端宠物洗护店接待与零售展示区",
    label: "01 / 接待与零售区",
    title: "温润前厅",
    description:
      "胡桃木、浅玉色玻璃与柔和灯光，让到店第一步就有干净、舒缓的高级感。",
  },
  {
    image: "/assets/store/washing-suite.png",
    alt: "高端宠物洗护店洗护护理区",
    label: "02 / 洗护护理区",
    title: "可视化护理",
    description:
      "分区浴缸、玻璃隔断和整齐工具位，强调卫生、专业和安静护理节奏。",
  },
  {
    image: "/assets/store/vip-styling.png",
    alt: "高端宠物洗护店 VIP 造型烘干区",
    label: "03 / VIP 造型区",
    title: "私享造型",
    description:
      "独立梳理台、低噪烘干和家长等候位，适合更需要安抚和专注的毛孩子。",
  },
];

const services = [
  {
    icon: "洗",
    title: "基础香氛洗护",
    description:
      "温和清洁、耳道清理、吹干梳毛、脚底毛修剪，适合日常护理。",
    price: "¥88",
  },
  {
    icon: "剪",
    title: "全身造型精修",
    description:
      "按品种和脸型定制造型，包含基础洗护、造型修剪和毛发蓬松护理。",
    price: "¥168",
  },
  {
    icon: "护",
    title: "皮毛 SPA 养护",
    description:
      "针对干燥、打结、换毛期毛躁，使用低敏护理乳和深层梳理流程。",
    price: "¥128",
  },
];

const features = [
  ["低敏产品", "精选温和配方，减少刺激，幼宠和敏感肌也能找到合适方案。"],
  ["透明可视", "开放式洗护区，家长可等候观察，护理节点也会主动同步。"],
  ["性格分级", "怕水、怕吹、紧张型宠物会安排更慢节奏和更多安抚时间。"],
  ["健康提醒", "护理时留意皮肤、耳朵、趾间状态，发现异常及时提醒家长。"],
];

const processSteps = [
  {
    title: "到店评估",
    duration: "5-8 分钟",
    description: "先让宠物熟悉护理台，再确认体重、毛况、皮肤状态和情绪敏感点。",
    checks: ["记录护理禁忌", "确认毛结位置", "选择洗护方案"],
  },
  {
    title: "温水清洁",
    duration: "18-25 分钟",
    description: "按背部、腹部、四肢和尾巴分区打湿，使用适合肤质的低敏浴液。",
    checks: ["水温 36-38℃", "避开眼耳口鼻", "重点清洁脚底"],
  },
  {
    title: "吹干梳理",
    duration: "20-35 分钟",
    description: "低噪吹水机配合手梳分层吹干，边吹边安抚，减少拉扯和静电。",
    checks: ["底毛完全干透", "拆开轻微毛结", "修整脚底毛"],
  },
  {
    title: "交付反馈",
    duration: "5 分钟",
    description: "现场复核皮毛状态，同步护理记录，并给出居家梳毛与复洗建议。",
    checks: ["拍照留档", "说明异常提醒", "预约下次护理"],
  },
];

const quotes = [
  {
    quote: "“我家柯基以前一进洗澡店就刹车，这次店员一直蹲着安抚，出来还摇尾巴。”",
    owner: "土豆家长",
    service: "柯基 / 基础洗护",
    rating: "5.0",
  },
  {
    quote: "“长毛猫打结处理得很细，没有硬拽，回家以后毛蓬蓬的，像刚出炉的云朵。”",
    owner: "奶盖家长",
    service: "布偶猫 / 皮毛 SPA",
    rating: "4.9",
  },
  {
    quote: "“造型不是千篇一律，会根据狗狗脸型剪，拍照直接出片，朋友圈被问爆。”",
    owner: "年糕家长",
    service: "比熊 / 全身精修",
    rating: "5.0",
  },
  {
    quote: "“洗完身上不是刺鼻香味，是很清爽的奶香，抱回家一路都忍不住埋头闻。”",
    owner: "芝麻家长",
    service: "泰迪 / 香氛洗护",
    rating: "5.0",
  },
  {
    quote: "“我家猫超级怕吹风，这里分段吹干，还会让它休息，回家没有应激躲床底。”",
    owner: "豆包家长",
    service: "英短 / 低噪护理",
    rating: "4.9",
  },
  {
    quote: "“脚底毛和指甲修得很干净，店员还提醒耳朵有点红，感觉不是流水线洗护。”",
    owner: "小满家长",
    service: "柴犬 / 全套护理",
    rating: "5.0",
  },
  {
    quote: "“预约后会提前确认毛况和性格，到店不用重复解释，整个流程特别顺。”",
    owner: "啵啵家长",
    service: "雪纳瑞 / 造型精修",
    rating: "4.9",
  },
  {
    quote: "“透明洗护区很安心，能看到护理过程，店员每一步都很轻，孩子明显放松。”",
    owner: "奶昔家长",
    service: "金毛 / 基础洗护",
    rating: "5.0",
  },
];

const quoteLoop = [...quotes, ...quotes];

const getTomorrowMorningTime = () => {
  const tomorrowMorning = new Date();
  tomorrowMorning.setDate(tomorrowMorning.getDate() + 1);
  tomorrowMorning.setHours(9, 30, 0, 0);

  const year = tomorrowMorning.getFullYear();
  const month = String(tomorrowMorning.getMonth() + 1).padStart(2, "0");
  const day = String(tomorrowMorning.getDate()).padStart(2, "0");
  const hour = String(tomorrowMorning.getHours()).padStart(2, "0");
  const minute = String(tomorrowMorning.getMinutes()).padStart(2, "0");

  return `${year}-${month}-${day}T${hour}:${minute}`;
};

export default function Home() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % environmentSlides.length);
    }, 4200);

    return () => window.clearInterval(timer);
  }, []);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);
    const name = formData.get("name")?.toString().trim() || "家长";
    const expectedTime = formData.get("expectedTime")?.toString().replace("T", " ") || "您期望的到店时间";

    window.alert(`${name}，预约信息已收到！我们会尽快联系您确认 ${expectedTime} 的档期。`);
    form.reset();
  };

  return (
    <div className="page">
      <header className="container nav">
        <a className="brand" href="#">
          <span className="brand-mark">Paw</span>
          <span>毛茸茸研究所</span>
        </a>
        <nav className="nav-links" aria-label="主导航">
          <a href="#services">洗护套餐</a>
          <a href="#why">门店优势</a>
          <a href="#environment">门店环境</a>
          <a href="#process">服务流程</a>
          <a href="#booking">立即预约</a>
        </nav>
      </header>

      <main>
        <section className="container booking-section" id="booking">
          <div className="booking reveal">
            <div>
              <span className="eyebrow">今日可约</span>
              <h2>给毛孩子订一个泡泡档期。</h2>
              <p>
                填写信息后，我们会在 10
                分钟内联系你确认时间、宠物体型和适合的洗护方案。
              </p>
            </div>
            <form id="bookingForm" onSubmit={handleSubmit}>
              <div className="form-row">
                <input type="text" name="name" placeholder="您的称呼" required />
                <input type="tel" name="phone" placeholder="联系电话" required />
              </div>
              <div className="form-row">
                <select name="pet" required defaultValue="">
                  <option value="">宠物类型</option>
                  <option>狗狗</option>
                  <option>猫咪</option>
                  <option>其他小宠</option>
                </select>
                <select name="service" required defaultValue="">
                  <option value="">选择服务</option>
                  <option>基础香氛洗护</option>
                  <option>全身造型精修</option>
                  <option>皮毛 SPA 养护</option>
                </select>
              </div>
              <label className="time-field">
                <span>期望到店时间</span>
                <input
                  type="datetime-local"
                  name="expectedTime"
                  required
                  defaultValue={getTomorrowMorningTime()}
                />
              </label>
              <textarea
                name="note"
                placeholder="宠物名字、体重、性格或特别注意事项"
              />
              <button className="button" type="submit">
                提交预约
              </button>
            </form>
          </div>
        </section>

        <section className="container hero">
          <div className="reveal">
            <span className="eyebrow">低压洗护 / 一宠一巾 / 可视化陪护</span>
            <h1>把洗澡这件小事，变成宠物的松弛时刻。</h1>
            <p>
              我们为猫咪和狗狗提供温和洗护、精修造型、皮毛养护和基础健康观察。
              香香软软地回家，也把安全感一起带回家。
            </p>
            <div className="hero-actions">
              <a className="button" href="#booking">
                预约洗护
              </a>
              <a className="button secondary" href="#services">
                查看套餐
              </a>
            </div>
          </div>

          <div className="hero-card reveal delay-1" aria-label="正在享受泡泡浴的小狗插画">
            <span className="bubble one" />
            <span className="bubble two" />
            <span className="bubble three" />
            <div className="pet">
              <div className="foam">
                <span />
                <span />
                <span />
                <span />
              </div>
              <div className="face">
                <span className="eye left" />
                <span className="eye right" />
                <span className="nose" />
                <span className="smile" />
              </div>
            </div>
            <div className="stats">
              <div className="stat">
                <strong>4.9</strong>
                <span>顾客评分</span>
              </div>
              <div className="stat">
                <strong>30min</strong>
                <span>最快到店</span>
              </div>
              <div className="stat">
                <strong>1v1</strong>
                <span>专属护理</span>
              </div>
            </div>
          </div>
        </section>

        <section className="container" id="services">
          <div className="section-head reveal">
            <h2>从日常清洁到精致造型，都给毛孩子安排妥当。</h2>
            <p>
              不同品种、毛量和性格会有不同方案，店员会先做皮毛评估，再开始护理。
            </p>
          </div>
          <div className="service-grid">
            {services.map((service, index) => (
              <article
                className={`service-card reveal ${index === 1 ? "delay-1" : ""} ${
                  index === 2 ? "delay-2" : ""
                }`}
                key={service.title}
              >
                <div className="icon">{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <div className="price">
                  <strong>{service.price}</strong> 起
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="container" id="why">
          <div className="features">
            <article className="feature big reveal">
              <div>
                <span className="eyebrow">为什么选择我们</span>
                <h2>洗得干净，也要洗得安心。</h2>
              </div>
              <p>
                每只宠物独立工具包、洗护区实时消毒、低噪音吹水机、全程安抚陪伴。
                我们不追求快，而是追求宠物愿意再来。
              </p>
            </article>
            <div className="feature-list">
              {features.map(([title, description], index) => (
                <article
                  className={`feature reveal ${index % 2 === 0 ? "delay-1" : "delay-2"}`}
                  key={title}
                >
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="container" id="environment">
          <div className="section-head reveal">
            <h2>店内环境以图片形式呈现，风格参考高端宠物洗护空间。</h2>
            <p>
              以下为 AI 生成的非真实门店场景，用来展示理想中的接待、洗护和造型区域氛围。
            </p>
          </div>
          <div className="environment-showcase">
            <div className="environment-carousel reveal" aria-label="店内环境轮播图">
              {environmentSlides.map((slide, index) => {
                const isActive = index === activeSlide;

                return (
                  <article
                    className={`environment-slide ${isActive ? "is-active" : ""}`}
                    aria-hidden={!isActive}
                    key={slide.title}
                  >
                    <Image
                      src={slide.image}
                      alt={slide.alt}
                      fill
                      priority={index === 0}
                      sizes="(max-width: 920px) calc(100vw - 24px), 822px"
                      style={{ objectFit: "cover" }}
                    />
                    <div className="environment-caption">
                      <span>{slide.label}</span>
                      <h3>{slide.title}</h3>
                      <p>{slide.description}</p>
                    </div>
                  </article>
                );
              })}
            </div>
            <aside className="environment-panel reveal delay-1">
              <div>
                <span className="eyebrow">AI 生成示意图</span>
                <h3>不是真实门店，却能表达空间气质。</h3>
                <p>
                  三张图分别覆盖前厅、洗护、造型三个核心区域，统一采用中国高端宠物洗护店的清洁、温润、低压氛围。
                </p>
              </div>
              <ul className="environment-notes">
                <li>前厅：接待与产品展示</li>
                <li>洗护：分区护理与透明动线</li>
                <li>造型：私密安静的精修空间</li>
              </ul>
              <div className="carousel-dots" aria-label="切换环境图片">
                {environmentSlides.map((slide, index) => (
                  <button
                    className={`carousel-dot ${index === activeSlide ? "is-active" : ""}`}
                    type="button"
                    aria-label={`查看${slide.title}`}
                    onClick={() => setActiveSlide(index)}
                    key={slide.title}
                  />
                ))}
              </div>
            </aside>
          </div>
        </section>

        <section className="container" id="process">
          <div className="section-head reveal">
            <h2>四步拆解一次完整洗护，家长看得懂，宠物也更放松。</h2>
            <p>从到店评估到回家护理建议，每一步都有明确检查点和交付内容。</p>
          </div>
          <div className="process-map reveal" aria-label="服务流程可视化">
            <span>评估建档</span>
            <i />
            <span>分区清洗</span>
            <i />
            <span>吹整复核</span>
            <i />
            <span>交付回访</span>
          </div>
          <div className="process">
            {processSteps.map((step, index) => (
              <article
                className={`step reveal ${index === 1 ? "delay-1" : ""} ${
                  index === 2 ? "delay-2" : ""
                }`}
                key={step.title}
              >
                <div className="step-top">
                  <span className="step-duration">{step.duration}</span>
                  <span className="step-number">{String(index + 1).padStart(2, "0")}</span>
                </div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
                <ul>
                  {step.checks.map((check) => (
                    <li key={check}>{check}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="container">
          <div className="section-head reveal">
            <h2>这些小客人，已经香喷喷地回家了。</h2>
            <p>
              真实的好评，大多来自家长发现宠物没有那么害怕洗澡的那一刻。
            </p>
          </div>
          <div className="quotes" aria-label="客户评价轮播">
            <div className="quotes-track">
              {quoteLoop.map((quoteItem, index) => (
                <article
                  className="quote"
                  key={`${quoteItem.owner}-${index}`}
                  aria-hidden={index >= quotes.length}
                >
                  <div className="quote-rating" aria-label={`${quoteItem.rating} 分评价`}>
                    <span aria-hidden="true">★★★★★</span>
                    <b>{quoteItem.rating}</b>
                  </div>
                  <p>{quoteItem.quote}</p>
                  <strong>{quoteItem.owner}</strong>
                  <span>{quoteItem.service}</span>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="container">
        毛茸茸研究所 / 营业时间 10:00-21:00 / 地址：城市花园路 88 号
      </footer>
    </div>
  );
}
