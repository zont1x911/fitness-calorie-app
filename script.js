const userProfile = {
  name: "用户",
  age: 19,
  gender: "男",
  height: 173,
  weight: 71,
  activityLevel: "每周训练3-5次",
  goal: "减脂保肌",
};

const bodyAnalysis = {
  bmi: 23.7,
  bmr: 1700,
  tdee: 2400,
  targetCaloriesMin: 1800,
  targetCaloriesMax: 2000,
  proteinMin: 115,
  proteinMax: 145,
  fatMin: 45,
  fatMax: 60,
  deficitMin: 400,
  deficitMax: 600,
};

const todayNutrition = {
  targetCalories: 1800,
  eatenCalories: 1260,
  burnedCalories: 320,
  currentDeficit: 450,
  carbs: 145,
  carbsTarget: 180,
  protein: 92,
  proteinTarget: 130,
  fat: 38,
  fatTarget: 55,
};

const meals = [
  {
    type: "早餐",
    name: "燕麦 + 鸡蛋 + 牛奶",
    calories: 420,
    carbs: 48,
    protein: 28,
    fat: 12,
    photoClass: "food-a",
    image: "./assets/food-oat-egg.svg",
    sourceTag: "手动记录",
    note: "蛋白质还不错",
  },
  {
    type: "午餐",
    name: "米饭 + 鸡胸肉 + 西兰花",
    calories: 620,
    carbs: 72,
    protein: 46,
    fat: 15,
    photoClass: "food-b",
    image: "./assets/food-chicken-rice.svg",
    sourceTag: "食堂估算",
    note: "食堂这样选更稳",
  },
  {
    type: "晚餐",
    name: "牛肉沙拉 + 玉米",
    calories: 480,
    carbs: 42,
    protein: 38,
    fat: 18,
    photoClass: "food-c",
    image: "./assets/food-beef-salad.svg",
    sourceTag: "拍照识别",
    note: "晚餐别太油",
  },
];

const userTypes = [
  {
    type: "student",
    title: "学生党",
    description: "食堂、宿舍、低预算、课程时间不固定",
    tags: ["学校食堂", "低预算", "易执行", "学生减脂"],
  },
  {
    type: "office",
    title: "上班族",
    description: "外卖、便利店、公司食堂、久坐办公",
    tags: ["外卖估算", "久坐控脂", "工作餐", "加班饮食"],
  },
  {
    type: "fitness",
    title: "健身训练用户",
    description: "训练日和休息日动态调整碳水与蛋白质",
    tags: ["高蛋白", "训练日", "保肌减脂", "运动消耗"],
  },
];

const schoolProfile = {
  schoolName: "四川大学锦江学院",
  dataStatus: "部分匹配",
  estimateMethod: "相似高校食堂数据估算",
  note: "暂未收录完整学校食堂数据，系统将参考相似高校食堂常见菜品进行热量估算。",
};

const cafeteriaFoods = [
  {
    name: "米饭",
    category: "主食类",
    calories: 260,
    carbs: 58,
    protein: 5,
    fat: 1,
    recommendLevel: "适量",
    source: "相似食堂估算",
  },
  {
    name: "鸡胸肉",
    category: "蛋白质类",
    calories: 165,
    carbs: 0,
    protein: 31,
    fat: 4,
    recommendLevel: "推荐",
    source: "相似食堂估算",
  },
  {
    name: "番茄炒蛋",
    category: "蛋白质类",
    calories: 220,
    carbs: 12,
    protein: 14,
    fat: 13,
    recommendLevel: "适量",
    source: "相似食堂估算",
  },
  {
    name: "清炒时蔬",
    category: "蔬菜类",
    calories: 120,
    carbs: 12,
    protein: 4,
    fat: 6,
    recommendLevel: "推荐",
    source: "用户修正",
  },
  {
    name: "炸鸡排",
    category: "高风险食物",
    calories: 520,
    carbs: 35,
    protein: 28,
    fat: 31,
    recommendLevel: "少吃",
    source: "相似食堂估算",
  },
];

const takeawayFoods = [
  {
    name: "鸡胸肉轻食",
    calories: 520,
    carbs: 45,
    protein: 42,
    fat: 16,
    scene: "外卖",
    highlight: "高蛋白",
    advice: "适合减脂，注意酱料不要太多",
    sticker: "少油少酱",
    recommendScore: 4,
  },
  {
    name: "黄焖鸡米饭",
    calories: 820,
    carbs: 95,
    protein: 38,
    fat: 30,
    scene: "外卖",
    highlight: "油脂偏高",
    advice: "油脂偏高，米饭建议半份",
    sticker: "米饭半份",
    recommendScore: 3,
  },
  {
    name: "炸鸡汉堡套餐",
    calories: 1100,
    carbs: 100,
    protein: 35,
    fat: 55,
    scene: "外卖",
    highlight: "脂肪偏高",
    advice: "脂肪和热量偏高，不建议频繁选择",
    sticker: "炸物少碰",
    recommendScore: 1,
  },
  {
    name: "麻辣烫",
    calories: "600 - 900",
    carbs: 65,
    protein: 32,
    fat: 28,
    scene: "外卖",
    highlight: "取决于食材和汤底",
    advice: "建议少丸子、少油汤，优先蔬菜和瘦肉",
    sticker: "少油汤",
    recommendScore: 3,
  },
];

const calendarRecords = {
  2: "food-a",
  4: "food-b",
  6: "food-c",
  8: "food-d",
  9: "food-e",
  12: "food-b",
  15: "food-c",
  18: "food-d",
  20: "food-a",
  21: "food-e",
  24: "food-b",
  27: "food-c",
};

const scanBaseFood = {
  name: "鸡胸肉米饭套餐",
  calories: 580,
  carbs: 66,
  protein: 43,
  fat: 17,
  confidence: 86,
  image: "./assets/scan-meal.svg",
  ingredients: [
    { name: "米饭", calories: 260 },
    { name: "鸡胸肉", calories: 180 },
    { name: "西兰花", calories: 60 },
    { name: "食用油", calories: 80 },
  ],
};

const recipes = [
  {
    title: "训练日高蛋白饮食方案",
    tags: ["高蛋白", "训练日", "保肌减脂"],
    suitable: "有健身习惯的人",
    calorieRange: "1800 - 2100 kcal",
    goal: "补足蛋白质，同时保留训练表现",
    desc: "适合想保肌减脂的人。每日蛋白质目标 120g+，训练日前后保留适量碳水。",
    visual: "recipe-a",
    image: "./assets/recipe-fitness.svg",
    sticker: "高蛋白",
    audience: ["fitness"],
  },
  {
    title: "大基数 14 天稳定减脂方案",
    tags: ["控热量", "饱腹感", "低油"],
    suitable: "刚开始减脂的人",
    calorieRange: "1600 - 1900 kcal",
    goal: "不极端节食，先建立稳定记录习惯",
    desc: "食材简单，强调稳定执行，优先保证饱腹感和热量缺口。",
    visual: "recipe-b",
    image: "./assets/recipe-stable.svg",
    sticker: "不饿肚子",
    audience: ["student", "office"],
  },
  {
    title: "学生党 7 天食堂减脂方案",
    tags: ["食堂友好", "低预算", "易执行"],
    suitable: "食堂、宿舍、课程时间不固定",
    calorieRange: "1700 - 1900 kcal",
    goal: "用食堂常见菜搭出高蛋白组合",
    desc: "适合大学生，尽量选择食堂常见食物，不极端节食。",
    visual: "recipe-c",
    image: "./assets/recipe-student.svg",
    sticker: "食堂友好",
    audience: ["student"],
  },
  {
    title: "上班族 5 天外卖控脂方案",
    tags: ["外卖友好", "少油少酱", "久坐控脂"],
    suitable: "外卖、便利店、公司食堂",
    calorieRange: "1700 - 2000 kcal",
    goal: "工作日午餐更稳，避免高油高糖",
    desc: "适合工作日午餐和加班晚餐，优先选择高蛋白、低油脂组合。",
    visual: "recipe-d",
    image: "./assets/recipe-office.svg",
    sticker: "少油少酱",
    audience: ["office"],
  },
];

const appState = {
  activeTab: "home",
  userType: "student",
  portion: 1,
  scanFood: { ...scanBaseFood, ingredients: [...scanBaseFood.ingredients] },
};

const identityAdvice = {
  student:
    "晚餐在食堂可以选择：米饭半份 + 鸡蛋/鸡胸肉/瘦肉 + 两份蔬菜。今天脂肪接近上限，尽量避开炸物和奶茶。",
  office:
    "今天午餐如果点外卖，建议选择轻食、鸡肉饭或牛肉饭，备注少油少酱。避免炸鸡套餐和重油炒饭。",
  fitness:
    "今天如果是训练日，晚餐可以保留适量碳水，优先补足蛋白质，不建议完全不吃主食。",
};

const identitySticker = {
  student: "食堂这样选更稳",
  office: "外卖少油少酱",
  fitness: "训练日别断碳",
};

const identityIcons = {
  student: "graduation-cap",
  office: "briefcase-business",
  fitness: "dumbbell",
};

const bodyMetricDetails = [
  {
    label: "BMI",
    value: bodyAnalysis.bmi,
    icon: "scale",
    explanation: "判断基础体重状态。",
  },
  {
    label: "BMR",
    value: `约 ${bodyAnalysis.bmr} kcal`,
    icon: "flame",
    explanation: "身体维持生命活动的基础消耗。",
  },
  {
    label: "TDEE",
    value: `约 ${bodyAnalysis.tdee} kcal`,
    icon: "timer",
    explanation: "一天总消耗，包含日常活动和训练。",
  },
  {
    label: "减脂建议摄入",
    value: `${bodyAnalysis.targetCaloriesMin} - ${bodyAnalysis.targetCaloriesMax} kcal`,
    icon: "target",
    explanation: "温和控制热量，更适合长期执行。",
  },
  {
    label: "推荐热量缺口",
    value: `${bodyAnalysis.deficitMin} - ${bodyAnalysis.deficitMax} kcal / 天`,
    icon: "activity",
    explanation: "减脂关键，但不宜过大。",
  },
  {
    label: "推荐蛋白质",
    value: `${bodyAnalysis.proteinMin} - ${bodyAnalysis.proteinMax}g / 天`,
    icon: "dumbbell",
    explanation: "帮助保肌，提高饱腹感。",
  },
  {
    label: "推荐脂肪",
    value: `${bodyAnalysis.fatMin} - ${bodyAnalysis.fatMax}g / 天`,
    icon: "droplet",
    explanation: "保留必要脂肪，避开过量油炸。",
  },
];

const formatKcal = (value) => `${Math.round(value)} kcal`;
const formatGram = (value) => `${Number(value).toFixed(value % 1 === 0 ? 0 : 1)}g`;
const percent = (value, target) => Math.min(Math.round((value / target) * 100), 100);
const precise = (value) => Number(value).toFixed(1).replace(".0", "");

const iconFallbacks = {
  activity: "⌁",
  "arrow-up-right": "↗",
  "badge-check": "✓",
  "battery-full": "▰",
  "battery-medium": "▰",
  bookmark: "⌑",
  "book-open-check": "▤",
  "briefcase-business": "▣",
  camera: "◉",
  "calendar-days": "□",
  database: "▦",
  droplet: "◍",
  dumbbell: "━",
  flame: "♨",
  "graduation-cap": "⌂",
  house: "⌂",
  minus: "−",
  pencil: "✎",
  plus: "+",
  scale: "▣",
  signal: "▥",
  "sliders-horizontal": "≡",
  sparkles: "✦",
  target: "◎",
  timer: "◷",
  "user-round": "◌",
  wheat: "◒",
  wifi: "⌁",
  x: "×",
};

function createIcon(name) {
  if (!window.lucide) {
    return `<span class="fallback-icon" data-fallback-icon="${name}" aria-hidden="true">${iconFallbacks[name] || "•"}</span>`;
  }

  return `<i data-lucide="${name}"></i>`;
}

function renderSticker(text, tone = "green") {
  return `<span class="sticker-chip sticker-${tone}">${text}</span>`;
}

function getActiveUserType() {
  return userTypes.find((item) => item.type === appState.userType) || userTypes[0];
}

function renderHome() {
  const remaining = todayNutrition.targetCalories - todayNutrition.eatenCalories;
  const deficit = todayNutrition.currentDeficit;
  const intakePercent = percent(todayNutrition.eatenCalories, todayNutrition.targetCalories);
  const proteinGap = todayNutrition.proteinTarget - todayNutrition.protein;
  const activeType = getActiveUserType();

  document.querySelector("#homeScreen").innerHTML = `
    <section class="home-hero">
      <div class="top-row">
        <div class="greeting">
          <p class="eyebrow">FitCal 场景减脂助手</p>
          <h1>今天也别饿着减脂</h1>
          <p class="hero-subtitle">稳定热量缺口 + 足够蛋白质，比极端节食更有效。</p>
          <p class="date-line">2026 / 05 / 20</p>
        </div>
        <div class="hero-avatar-wrap">
          ${renderSticker("今日稳住", "orange")}
          <div class="avatar" aria-label="用户头像占位"></div>
        </div>
      </div>

      <div class="status-pill">${createIcon(identityIcons[appState.userType])} ${activeType.title} · 减脂期 · 高蛋白</div>
      ${renderUserTypeSelector()}
    </section>

    <section class="card calorie-card">
      <div class="calorie-card-head">
        <div>
          <p class="eyebrow">今日热量总览</p>
          <h2>缺口刚刚好</h2>
        </div>
        ${renderSticker("稳定缺口中", "green")}
      </div>
      <div class="calorie-layout">
        <div class="ring" style="--progress: ${intakePercent}%">
          <div class="ring-inner">
            <div>
              <strong>${todayNutrition.eatenCalories}</strong>
              <span>kcal 已摄入</span>
            </div>
          </div>
        </div>
        <div class="metric-stack">
          <div class="metric-item">
            <span>${createIcon("target")} 今日目标</span>
            <strong>${todayNutrition.targetCalories} kcal</strong>
          </div>
          <div class="metric-item">
            <span>${createIcon("flame")} 进度</span>
            <strong>${intakePercent}%</strong>
          </div>
          <div class="metric-item">
            <span>${createIcon("battery-medium")} 剩余</span>
            <strong>${remaining} kcal</strong>
          </div>
          <div class="metric-item">
            <span>${createIcon("timer")} 运动消耗</span>
            <strong>${todayNutrition.burnedCalories} kcal</strong>
          </div>
          <div class="metric-item">
            <span>${createIcon("activity")} 当前缺口</span>
            <strong>约 ${deficit} kcal</strong>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="section-head">
        <h2>三大营养素</h2>
        <p class="subtle">保肌减脂重点看蛋白质</p>
      </div>
      <div class="macro-grid">
        ${renderMacro("碳水", todayNutrition.carbs, todayNutrition.carbsTarget, "wheat", "#e7bd5e", "正常")}
        ${renderMacro("蛋白质", todayNutrition.protein, todayNutrition.proteinTarget, "dumbbell", "#6577d4", `还差 ${proteinGap}g`)}
        ${renderMacro("脂肪", todayNutrition.fat, todayNutrition.fatTarget, "droplet", "#df7d75", "接近上限")}
      </div>
    </section>

    <section class="section insight-row">
      <div class="mini-stat mini-stat-warm">
        <p class="mini-label">减脂摄入区间</p>
        <strong>${bodyAnalysis.targetCaloriesMin}-${bodyAnalysis.targetCaloriesMax}</strong>
        <p class="subtle">kcal / 天</p>
      </div>
      <div class="mini-stat mini-stat-cool">
        <p class="mini-label">蛋白质还差</p>
        <strong>${proteinGap}g</strong>
        <p class="subtle">晚餐优先补足</p>
      </div>
    </section>

    ${renderSceneModule()}

    <section class="section card advice-card">
      <div class="advice-title-row">
        <h2>${createIcon("sparkles")} 今日建议</h2>
        ${renderSticker(identitySticker[appState.userType], appState.userType === "office" ? "blue" : "green")}
      </div>
      <p>${identityAdvice[appState.userType]}</p>
      <div class="advice-foot">
        <span>蛋白质还差 ${proteinGap}g</span>
        <span>当前缺口约 ${deficit} kcal</span>
      </div>
    </section>
  `;

  bindUserTypeControls();
}

function renderUserTypeSelector() {
  return `
    <section class="identity-panel" aria-label="选择你的减脂场景">
      <div class="identity-panel-head">
        <div>
          <p class="eyebrow">身份分流</p>
          <h2>选择今天的饮食场景</h2>
        </div>
        <span class="micro-pill">动态建议</span>
      </div>
      <div class="identity-list">
        ${userTypes
          .map(
            (item) => `
              <button class="identity-card ${appState.userType === item.type ? "is-selected" : ""}" data-user-type="${item.type}" type="button">
                <div class="identity-icon">${createIcon(identityIcons[item.type])}</div>
                <div>
                  <strong>${item.title}</strong>
                  <p>${item.description}</p>
                  <div class="identity-tags">
                    ${item.tags.map((tag) => `<span>${tag}</span>`).join("")}
                  </div>
                </div>
              </button>
            `
          )
          .join("")}
      </div>
    </section>
  `;
}

function bindUserTypeControls() {
  document.querySelectorAll("[data-user-type]").forEach((button) => {
    button.addEventListener("click", () => {
      appState.userType = button.dataset.userType;
      renderHome();
      renderRecords();
      renderRecipes();
      renderProfile();
      showToast("身份模式已切换");
      refreshIcons();
    });
  });
}

function renderSceneModule() {
  if (appState.userType === "student") {
    return renderStudentScene();
  }

  if (appState.userType === "office") {
    return renderTakeawayScene();
  }

  return renderFitnessScene();
}

function renderStudentScene() {
  return `
    <section class="section scene-section student-scene">
      <div class="scene-card school-card">
        <div class="scene-card-top">
          <div>
            <p class="eyebrow">学校食堂模式</p>
            <h2>我的学校食堂</h2>
          </div>
          <div class="school-badges">
            ${renderSticker("食堂估算中", "green")}
            <div class="school-status">${schoolProfile.dataStatus}</div>
          </div>
        </div>
        <div class="school-info-grid">
          <div><span>学校</span><strong>${schoolProfile.schoolName}</strong></div>
          <div><span>估算方式</span><strong>${schoolProfile.estimateMethod}</strong></div>
        </div>
        <p>${schoolProfile.note}你也可以手动修正结果。</p>
        <button class="scene-action" type="button">${createIcon("database")} 完善学校食堂数据</button>
      </div>
      ${renderCafeteriaLibrary()}
    </section>
  `;
}

function renderCafeteriaLibrary() {
  const categories = ["主食类", "蛋白质类", "蔬菜类", "高风险食物"];
  return `
    <div class="cafeteria-library">
      <div class="section-head">
        <h2>学校食堂热量库</h2>
        <p class="subtle">按减脂风险快速判断</p>
      </div>
      ${categories
        .map((category) => {
          const foods = cafeteriaFoods.filter((food) => food.category === category);
          return `
            <div class="food-category">
              <div class="category-title">
                <span>${renderCategoryIcon(category)} ${category}</span>
                <small>${foods.length} 项</small>
              </div>
              <div class="cafeteria-food-list">
                ${foods.map(renderCafeteriaFood).join("")}
              </div>
            </div>
          `;
        })
        .join("")}
    </div>
  `;
}

function renderCafeteriaFood(food) {
  return `
    <article class="canteen-food-card">
      <div>
        <div class="food-title-row">
          <h3>${food.name}</h3>
          ${renderLevelBadge(food.recommendLevel)}
        </div>
        <p>${food.calories} kcal · 碳水 ${food.carbs}g / 蛋白质 ${food.protein}g / 脂肪 ${food.fat}g</p>
      </div>
      <span class="source-chip">${food.source}</span>
    </article>
  `;
}

function renderCategoryIcon(category) {
  const iconMap = {
    主食类: "🍚",
    蛋白质类: "💪",
    蔬菜类: "🥬",
    高风险食物: "⚠",
  };
  return iconMap[category] || "·";
}

function renderTakeawayScene() {
  return `
    <section class="section scene-section office-scene">
      <div class="section-head">
        <div>
          <h2>今天外卖怎么选？</h2>
          <p class="subtle">按热量、蛋白质和油脂风险排序</p>
        </div>
        ${renderSticker("少油少酱", "blue")}
      </div>
      <div class="takeaway-list">
        ${takeawayFoods.map(renderTakeawayFood).join("")}
      </div>
    </section>
  `;
}

function renderTakeawayFood(food) {
  const riskClass = food.recommendScore >= 4 ? "good" : food.recommendScore >= 3 ? "medium" : "risk";
  return `
    <article class="takeaway-card ${riskClass}">
      <div class="takeaway-main">
        <span class="source-chip">${food.scene}</span>
        <h3>${food.name}</h3>
        <strong>约 ${food.calories} kcal</strong>
        <div class="takeaway-highlight">
          <span>${food.highlight}</span>
          ${renderSticker(food.sticker, riskClass === "risk" ? "red" : riskClass === "medium" ? "orange" : "green")}
        </div>
        <p>${food.advice}</p>
      </div>
      <div class="takeaway-side">
        <span>${renderScore(food.recommendScore)}</span>
        <small>推荐指数</small>
      </div>
    </article>
  `;
}

function renderFitnessScene() {
  return `
    <section class="section scene-section fitness-scene">
      <div class="scene-card training-card">
        <div class="scene-card-top">
          <div>
            <p class="eyebrow">训练日策略</p>
            <h2>今天按轻训练日分配</h2>
          </div>
          ${renderSticker("训练日别断碳", "blue")}
        </div>
        <div class="training-grid">
          <div><span>训练前</span><strong>保留 35% 碳水</strong></div>
          <div><span>训练后</span><strong>补足 38g 蛋白质</strong></div>
          <div><span>晚餐</span><strong>主食不清零</strong></div>
        </div>
        <p>训练日不建议把碳水压得过低，优先用鸡胸肉、牛肉、鸡蛋和低脂奶补足蛋白质。</p>
      </div>
    </section>
  `;
}

function renderLevelBadge(level) {
  const className = level === "推荐" ? "level-good" : level === "适量" ? "level-medium" : "level-risk";
  return `<span class="level-badge ${className}">${level}</span>`;
}

function renderScore(score) {
  return `${"★".repeat(score)}${"☆".repeat(5 - score)}`;
}

function renderMacro(name, current, target, icon, color, status) {
  const value = percent(current, target);
  const tone = status.includes("上限") ? "red" : status.includes("还差") ? "blue" : "green";
  return `
    <article class="macro-card">
      <div class="macro-icon" style="background: ${color}">${createIcon(icon)}</div>
      <div>
        <div class="macro-title">
          <span>${name}</span>
          <span>${current}g / ${target}g</span>
        </div>
        <div class="progress" style="--bar: ${color}; --value: ${value}%"><span></span></div>
        <div class="macro-status">${renderSticker(status, tone)}</div>
      </div>
      <div class="macro-percent">${value}%</div>
    </article>
  `;
}

function renderRecords() {
  const activeType = getActiveUserType();
  document.querySelector("#recordsScreen").innerHTML = `
    <div class="top-row">
      <div class="greeting">
        <p class="eyebrow">饮食照片墙</p>
        <h1>2026 年 5 月记录</h1>
      </div>
      <button class="icon-button" type="button" aria-label="筛选记录">${createIcon("sliders-horizontal")}</button>
    </div>

    <section class="record-summary-card">
      <div>
        <p class="eyebrow">长期打卡感</p>
        <h2>本月已记录 12 天</h2>
        <p>有照片的日期会显示缩略图，今天用蓝绿色边框高亮。</p>
      </div>
      ${renderSticker("今天稳住", "green")}
    </section>

    <section class="card calendar-card">
      <div class="calendar-grid">
        ${renderCalendar()}
      </div>
    </section>

    <section class="section">
      <div class="section-head">
        <h2>今日三餐</h2>
        <p class="subtle">${activeType.title} · ${todayNutrition.eatenCalories} / ${todayNutrition.targetCalories} kcal</p>
      </div>
      <div class="meal-list">
        ${meals.map(renderMeal).join("")}
        <article class="empty-meal">
          <div>
            <strong>加餐</strong>
            <span>拍照识别 · 建议优先选择酸奶、水果或低脂牛奶</span>
          </div>
          <button class="link-button" type="button">添加</button>
        </article>
      </div>
    </section>
  `;
}

function renderCalendar() {
  const weekdays = ["一", "二", "三", "四", "五", "六", "日"];
  const weekdayMarkup = weekdays.map((day) => `<div class="weekday">${day}</div>`).join("");
  const blanks = Array.from({ length: 4 }, () => `<div class="day-tile is-empty"></div>`).join("");
  const days = Array.from({ length: 31 }, (_, index) => {
    const day = index + 1;
    const recordClass = calendarRecords[day] || "";
    const classes = ["day-tile", recordClass ? "has-record" : "", day === 20 ? "is-today" : "", recordClass]
      .filter(Boolean)
      .join(" ");
    return `<div class="${classes}"><span>${day}</span></div>`;
  }).join("");

  return weekdayMarkup + blanks + days;
}

function renderMeal(meal) {
  const source = getMealSourceLabel(meal);
  return `
    <article class="meal-card">
      <div class="food-thumb ${meal.photoClass}" aria-hidden="true">
        ${meal.image ? `<img src="${meal.image}" alt="" loading="lazy" />` : ""}
      </div>
      <div class="meal-content">
        <div class="meal-tag-row">
          <span class="meal-type">${meal.type}</span>
          <span class="source-chip">${source}</span>
          ${renderSticker(meal.note, source.includes("拍照") ? "blue" : "green")}
        </div>
        <h3>${meal.name}</h3>
        <p class="meal-meta">${meal.calories} kcal<br />碳水 ${meal.carbs}g / 蛋白质 ${meal.protein}g / 脂肪 ${meal.fat}g</p>
        <button class="link-button" type="button">查看分析</button>
      </div>
    </article>
  `;
}

function getMealSourceLabel(meal) {
  if (meal.type === "午餐" && appState.userType === "office") {
    return "外卖估算";
  }

  if (meal.type === "午餐" && appState.userType === "fitness") {
    return "训练日餐单";
  }

  return meal.sourceTag;
}

function renderScan() {
  const food = scaledScanFood();

  document.querySelector("#scanScreen").innerHTML = `
    <div class="top-row">
      <div class="greeting">
        <p class="eyebrow">拍照识别</p>
        <h1>估算食物热量</h1>
      </div>
      <button class="icon-button" type="button" aria-label="重新拍摄">${createIcon("camera")}</button>
    </div>

    <section class="scan-hero food-d" style="--hero-image: url('${food.image}')">
      <div class="scan-caption">
        <div>
          <p class="eyebrow">已识别</p>
          <h1>${food.name}</h1>
        </div>
        ${renderSticker("记得修正份量", "orange")}
      </div>
    </section>

    <section class="card result-card">
      <div class="result-title">
        <div>
          <p class="eyebrow">识别结果</p>
          <h2>${food.name}</h2>
        </div>
        <div class="result-badges">
          <div class="confidence-badge">${food.confidence}% 置信度</div>
          <div class="calorie-badge">${precise(food.calories)} kcal</div>
        </div>
      </div>

      <div class="stepper" aria-label="份数调节器">
        <button id="decreasePortion" type="button" aria-label="减少份数">${createIcon("minus")}</button>
        <div class="portion-display">${precise(appState.portion)} 份</div>
        <button id="increasePortion" type="button" aria-label="增加份数">${createIcon("plus")}</button>
      </div>

      <div class="nutrition-strip">
        <div class="nutri-item carb"><span>${createIcon("wheat")} 碳水</span><strong>${formatGram(food.carbs)}</strong></div>
        <div class="nutri-item protein"><span>${createIcon("dumbbell")} 蛋白质</span><strong>${formatGram(food.protein)}</strong></div>
        <div class="nutri-item fat"><span>${createIcon("droplet")} 脂肪</span><strong>${formatGram(food.fat)}</strong></div>
      </div>
    </section>

    <section class="section card result-card">
      <div class="section-head">
        <h2>食材拆分</h2>
        <p class="subtle">可手动修正</p>
      </div>
      <div class="ingredient-list">
        ${food.ingredients
          .map((item) => `<div class="ingredient-item"><span>${item.name}</span><strong>${precise(item.calories)} kcal</strong></div>`)
          .join("")}
      </div>
      <div class="button-row">
        <button class="ghost-button" id="openFixModal" type="button">修正结果</button>
        <button class="primary-button" type="button">记录到今日饮食</button>
      </div>
      <div class="meal-log-buttons" aria-label="选择记录餐次">
        ${["早餐", "午餐", "晚餐", "加餐"].map((type) => `<button type="button">${type}</button>`).join("")}
      </div>
    </section>
  `;

  bindScanControls();
}

function scaledScanFood() {
  const portion = appState.portion;
  return {
    name: appState.scanFood.name,
    calories: appState.scanFood.calories * portion,
    carbs: appState.scanFood.carbs * portion,
    protein: appState.scanFood.protein * portion,
    fat: appState.scanFood.fat * portion,
    confidence: appState.scanFood.confidence,
    image: appState.scanFood.image,
    ingredients: appState.scanFood.ingredients.map((item) => ({
      ...item,
      calories: item.calories * portion,
    })),
  };
}

function bindScanControls() {
  document.querySelector("#decreasePortion")?.addEventListener("click", () => {
    appState.portion = Math.max(0.5, appState.portion - 0.5);
    renderScan();
    refreshIcons();
  });

  document.querySelector("#increasePortion")?.addEventListener("click", () => {
    appState.portion = Math.min(5, appState.portion + 0.5);
    renderScan();
    refreshIcons();
  });

  document.querySelector("#openFixModal")?.addEventListener("click", openFixModal);
}

function renderRecipes() {
  const activeType = getActiveUserType();
  const sortedRecipes = [...recipes].sort((a, b) => {
    const aMatch = a.audience.includes(appState.userType) ? 1 : 0;
    const bMatch = b.audience.includes(appState.userType) ? 1 : 0;
    return bMatch - aMatch;
  });

  document.querySelector("#recipesScreen").innerHTML = `
    <div class="top-row">
      <div class="greeting">
        <p class="eyebrow">饮食计划</p>
        <h1>${activeType.title}优先食谱</h1>
      </div>
      <button class="icon-button" type="button" aria-label="收藏食谱">${createIcon("bookmark")}</button>
    </div>
    <section class="scene-card recipe-scene-card">
      <div>
        <p class="eyebrow">当前身份推荐</p>
        <h2>${activeType.title}</h2>
        <p>${activeType.description}。食谱会优先展示更贴近你日常场景的方案。</p>
      </div>
      <div class="identity-tags">
        ${activeType.tags.map((tag) => `<span>${tag}</span>`).join("")}
      </div>
    </section>
    <div class="recipe-list">
      ${sortedRecipes
        .map(
          (recipe) => `
          <article class="recipe-card ${recipe.visual} ${recipe.audience.includes(appState.userType) ? "is-recommended" : ""}" style="--recipe-image: url('${recipe.image}')">
            <div class="recipe-overlay">
              <div class="recipe-top">
                <h2>${recipe.title}</h2>
                <div class="arrow-badge">${recipe.audience.includes(appState.userType) ? createIcon("badge-check") : createIcon("arrow-up-right")}</div>
              </div>
              <div class="recipe-sticker-row">
                ${renderSticker(recipe.sticker, recipe.audience.includes("office") ? "blue" : "green")}
                ${recipe.audience.includes(appState.userType) ? '<span class="recipe-match">适合当前身份</span>' : ""}
              </div>
              <div class="recipe-tags">
                ${recipe.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}
              </div>
              <div class="recipe-meta-row">
                <span>适合：${recipe.suitable}</span>
                <span>每日：${recipe.calorieRange}</span>
              </div>
              <p class="recipe-goal">目标：${recipe.goal}</p>
              <p>${recipe.desc}</p>
            </div>
          </article>
        `
        )
        .join("")}
    </div>
  `;
}

function renderProfile() {
  const activeType = getActiveUserType();
  document.querySelector("#profileScreen").innerHTML = `
    <div class="top-row">
      <div class="greeting">
        <p class="eyebrow">体质分析</p>
        <h1>${userProfile.goal}方案</h1>
      </div>
      <button class="icon-button" type="button" aria-label="编辑资料">${createIcon("pencil")}</button>
    </div>

    <section class="card profile-card">
      <div class="profile-summary">
        <div class="avatar"></div>
        <div>
          <h1>${userProfile.name}</h1>
          <p>${userProfile.goal} · ${userProfile.activityLevel}</p>
        </div>
      </div>
      <div class="info-grid">
        ${renderInfo("身高", `${userProfile.height} cm`)}
        ${renderInfo("体重", `${userProfile.weight} kg`)}
        ${renderInfo("年龄", userProfile.age)}
        ${renderInfo("性别", userProfile.gender)}
        ${renderInfo("训练频率", userProfile.activityLevel)}
        ${renderInfo("身份", activeType.title)}
        ${renderInfo("当前目标", userProfile.goal)}
      </div>
    </section>

    <section class="section card analysis-card">
      <div class="section-head">
        <h2>身体数据分析</h2>
        <p class="subtle">后续由 C 语言计算</p>
      </div>
      <div class="analysis-grid">
        ${bodyMetricDetails.map(renderMetricDetail).join("")}
      </div>
    </section>

    <section class="section card text-card">
      <h2>减脂目标建议</h2>
      <p>当前体重处于正常范围，但如果目标是线条更明显，可以采用温和热量缺口。建议每天保证足够蛋白质，不要极端节食。</p>
    </section>

    <section class="section card text-card">
      <h2>蛋白质与宏量建议</h2>
      <p>推荐蛋白质：${bodyAnalysis.proteinMin}g - ${bodyAnalysis.proteinMax}g / 天。推荐脂肪：${bodyAnalysis.fatMin}g - ${bodyAnalysis.fatMax}g / 天。推荐碳水：根据训练量动态调整。</p>
    </section>

    <p class="risk-note">本应用仅提供饮食记录和健身参考，不替代医学诊断或专业营养师建议。</p>
  `;
}

function renderInfo(label, value) {
  return `<div class="info-item"><span>${label}</span><strong>${value}</strong></div>`;
}

function renderAnalysis(label, value, wide = false) {
  return `<div class="analysis-item ${wide ? "is-wide" : ""}"><span>${label}</span><strong>${value}</strong></div>`;
}

function renderMetricDetail(metric) {
  return `
    <article class="analysis-item metric-detail-card">
      <div class="metric-detail-top">
        <div class="metric-detail-icon">${createIcon(metric.icon)}</div>
        <span>${metric.label}</span>
      </div>
      <strong>${metric.value}</strong>
      <p>${metric.explanation}</p>
    </article>
  `;
}

function setActiveTab(tab) {
  appState.activeTab = tab;
  document.querySelectorAll(".tab-item").forEach((item) => {
    item.classList.toggle("is-active", item.dataset.tab === tab);
  });
  document.querySelectorAll(".screen").forEach((screen) => {
    screen.classList.toggle("is-active", screen.dataset.screen === tab);
  });
  document.querySelector("#appScroll").scrollTop = 0;
  refreshIcons();
}

function openModal(modal) {
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
}

function closeModal(modal) {
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
}

function openFixModal() {
  const modal = document.querySelector("#fixModal");
  document.querySelector("#fixName").value = appState.scanFood.name;
  document.querySelector("#fixCalories").value = appState.scanFood.calories;
  document.querySelector("#fixCarbs").value = appState.scanFood.carbs;
  document.querySelector("#fixProtein").value = appState.scanFood.protein;
  document.querySelector("#fixFat").value = appState.scanFood.fat;
  openModal(modal);
}

function bindGlobalEvents() {
  document.querySelectorAll(".tab-item").forEach((item) => {
    item.addEventListener("click", () => setActiveTab(item.dataset.tab));
  });

  const addModal = document.querySelector("#addModal");
  const fixModal = document.querySelector("#fixModal");

  document.querySelector("#openAddModal").addEventListener("click", () => openModal(addModal));
  document.querySelector("#closeAddModal").addEventListener("click", () => closeModal(addModal));
  document.querySelector("#closeFixModal").addEventListener("click", () => closeModal(fixModal));

  document.querySelector("#addFoodForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const newMeal = {
      type: document.querySelector("#addMealType").value,
      name: document.querySelector("#addFoodName").value.trim() || "自定义饮食",
      calories: Number(document.querySelector("#addFoodCalories").value) || 0,
      carbs: Number(document.querySelector("#addFoodCarbs").value) || 0,
      protein: Number(document.querySelector("#addFoodProtein").value) || 0,
      fat: Number(document.querySelector("#addFoodFat").value) || 0,
      photoClass: "food-e",
      image: "./assets/food-chicken-rice.svg",
      sourceTag: "手动记录",
      note: "已临时保存",
    };

    meals.push(newMeal);
    applyMealToTodayNutrition(newMeal);
    renderHome();
    renderRecords();
    renderProfile();
    closeModal(addModal);
    showToast("已保存到今日饮食");
    refreshIcons();
  });

  [addModal, fixModal].forEach((modal) => {
    modal.addEventListener("click", (event) => {
      if (event.target === modal) {
        closeModal(modal);
      }
    });
  });

  document.querySelector("#fixForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const correctedName = document.querySelector("#fixName").value.trim() || scanBaseFood.name;
    const correctedCalories = Number(document.querySelector("#fixCalories").value) || scanBaseFood.calories;
    appState.scanFood = {
      name: correctedName,
      calories: correctedCalories,
      carbs: Number(document.querySelector("#fixCarbs").value) || scanBaseFood.carbs,
      protein: Number(document.querySelector("#fixProtein").value) || scanBaseFood.protein,
      fat: Number(document.querySelector("#fixFat").value) || scanBaseFood.fat,
      confidence: scanBaseFood.confidence,
      image: scanBaseFood.image,
      ingredients: [{ name: "修正后食物", calories: correctedCalories }],
    };
    closeModal(fixModal);
    renderScan();
    showToast("识别结果已修正");
    refreshIcons();
  });
}

function applyMealToTodayNutrition(meal) {
  todayNutrition.eatenCalories += meal.calories;
  todayNutrition.carbs += meal.carbs;
  todayNutrition.protein += meal.protein;
  todayNutrition.fat += meal.fat;
  todayNutrition.currentDeficit = Math.max(0, todayNutrition.currentDeficit - meal.calories);
}

let toastTimer;

function showToast(message) {
  const toast = document.querySelector("#toast");
  if (!toast) {
    return;
  }

  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 1800);
}

function refreshIcons() {
  if (window.lucide) {
    window.lucide.createIcons();
    return;
  }

  document.querySelectorAll("[data-lucide]").forEach((icon) => {
    const name = icon.getAttribute("data-lucide");
    icon.replaceWith(createFallbackIconNode(name));
  });
}

function createFallbackIconNode(name) {
  const fallback = document.createElement("span");
  fallback.className = "fallback-icon";
  fallback.dataset.fallbackIcon = name;
  fallback.setAttribute("aria-hidden", "true");
  fallback.textContent = iconFallbacks[name] || "•";
  return fallback;
}

function init() {
  renderHome();
  renderRecords();
  renderScan();
  renderRecipes();
  renderProfile();
  bindGlobalEvents();
  setActiveTab("home");
  refreshIcons();
}

document.addEventListener("DOMContentLoaded", init);
