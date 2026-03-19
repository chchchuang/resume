import { Download } from 'lucide-react';
import { WorkExperience } from './WorkExperience';

export function Resume() {
  const base = import.meta.env.BASE_URL;
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="py-12 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <div className="flex justify-center mb-6">
            <svg className="w-24 h-24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              <circle cx="9" cy="7" r="2" />
            </svg>
          </div>
          <h1 className="text-4xl text-gray-900 mb-4">完整履歷</h1>
          <p className="text-sm text-gray-500 italic">RESUME / 我的履歷 /</p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 pb-16 space-y-16">
        {/* Quick Navigation - Compact */}
        <section className="border-t border-b border-gray-200 py-4">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm justify-center">
            <button
              onClick={() => scrollToSection('key-strengths')}
              className="text-blue-600 hover:underline"
            >
              Key Strengths
            </button>
            <span className="text-gray-300">|</span>
            <button
              onClick={() => scrollToSection('luxgen')}
              className="text-blue-600 hover:underline"
            >
              納智捷
            </button>
            <button
              onClick={() => scrollToSection('vocus')}
              className="text-blue-600 hover:underline"
            >
              方格子
            </button>
            <button
              onClick={() => scrollToSection('vpon')}
              className="text-blue-600 hover:underline"
            >
              Vpon
            </button>
            <button
              onClick={() => scrollToSection('sanmin')}
              className="text-blue-600 hover:underline"
            >
              三民
            </button>
            <span className="text-gray-300">|</span>
            <button
              onClick={() => scrollToSection('skills')}
              className="text-blue-600 hover:underline"
            >
              技能
            </button>
            <button
              onClick={() => scrollToSection('education')}
              className="text-blue-600 hover:underline"
            >
              學歷
            </button>
          </div>
        </section>

        {/* PDF Download */}
        <section className="bg-blue-50 border-l-4 border-blue-500 p-6">
          <div className="flex items-start gap-3 mb-4">
            <Download className="w-5 h-5 text-blue-600 mt-1" />
            <div className="flex-1">
              <p className="text-sm text-gray-700 mb-4">
                Notion 的內容無法完整帶走？圖文並茂，PDF 格式版本歡迎直接下載外帶↓
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Download className="w-4 h-4 text-gray-600" />
                  <a
                    href="https://drive.google.com/file/d/1EZlb8OvRwViEAvt8Tb2Al_v5FNp_7iWc/view?usp=drive_link"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:underline text-sm"
                  >
                    中文履歷｜Resume (Chinese)
                  </a>
                  <span className="text-xs text-gray-500">2.8 MiB</span>
                </div>
                <div className="flex items-center gap-3">
                  <Download className="w-4 h-4 text-gray-600" />
                  <a
                    href="https://drive.google.com/file/d/1h1BCZCEDa0gGl_qr-llUWtoHotzFVyUG/view?usp=drive_link"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:underline text-sm"
                  >
                    英文履歷｜Resume (English)
                  </a>
                  <span className="text-xs text-gray-500">1.5 MiB</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Profile Section - Centered */}
        <section className="text-center pb-12 border-b border-gray-200">
          <img
            src={`${base}fresh-profile.jpeg`}
            alt="Fresh Lin Profile"
            className="w-40 h-40 object-cover mx-auto mb-6"
          />
          <h2 className="text-3xl text-gray-900 mb-2">林欣萱</h2>
          <p className="text-xl text-gray-700 mb-3">Digital Marketing</p>
          <p className="text-sm text-gray-600">New Taipei City, Taiwan</p>
        </section>

        {/* Key Strengths */}
        <section className="space-y-6" id="key-strengths">
          <div className="flex items-center gap-3 mb-6">
            <span className="text-2xl">📍</span>
            <h2 className="text-2xl text-gray-900">Key Strengths</h2>
          </div>
          <div className="space-y-4">
            <div className="border-l-4 border-gray-300 pl-6 py-2">
              <h3 className="font-medium text-gray-900 mb-2">5年+ 數位行銷與營運經驗</h3>
              <p className="text-sm text-gray-600">
                橫跨出版業、訂閱制內容平台與電動車產業，熟悉不同商業模式下的數位行銷 know-how。
              </p>
            </div>
            <div className="border-l-4 border-gray-300 pl-6 py-2">
              <h3 className="font-medium text-gray-900 mb-2">數據導向思維</h3>
              <p className="text-sm text-gray-600">
                熟練 GA4、Meta Ads Manager、Google Ads 等，能透過數據分析洞察問題並優化關鍵指標成效。
              </p>
            </div>
            <div className="border-l-4 border-gray-300 pl-6 py-2">
              <h3 className="font-medium text-gray-900 mb-2">關鍵成效實績</h3>
              <p className="text-sm text-gray-600">
                曾推動平台單月不重複訪客（UU）由 700 萬成長至 1,000 萬，並於電商節慶檔期創造百萬級營收。
              </p>
            </div>
            <div className="border-l-4 border-gray-300 pl-6 py-2">
              <h3 className="font-medium text-gray-900 mb-2">跨職能整合與商業思維</h3>
              <p className="text-sm text-gray-600">
                具會計背景，擅長預算控管、收益預估，並能有效協作開發、營運、設計團隊推進策略落地。
              </p>
            </div>
          </div>
        </section>

        {/* Work Experience */}
        <section className="space-y-8" id="work-experience">
          <div className="flex items-center gap-3 mb-6">
            <span className="text-2xl">📝</span>
            <h2 className="text-2xl text-gray-900">工作經歷</h2>
          </div>
          <div className="space-y-12">
            <div id="luxgen">
              {/* LUXGEN */}
              <WorkExperience
                company="納智捷汽車股份有限公司（LUXGEN）"
                logo={`${base}logo-luxgen.jpeg`}
                position="數位行銷管理師"
                period="七月 2024 - 迄今"
                location="New Taipei, Taiwan"
                responsibilities={[
                  {
                    title: '數位購車／試駕流程設計與轉換優化 (User Journey & Conversion)',
                    items: [
                      '斷點洞察與流程簡化：透過 GA4 分析定位「會員登入」為線上試駕報名的主要流失點；主導「去會員化」改版與表單欄位精簡，將平均報名完成時間由 14 小時縮短至 2.5 小時，並將舊會員轉換率提升至 5.0%。',
                      '數位銷售規劃：負責新車型上市之線上銷售流程設計，包含 Landing Page、預購流程與數據追蹤報表規劃，確保銷售環節可追蹤、可迭代、可優化。'
                    ]
                  },
                  {
                    title: '電商平台從 0 到 1 建置與營運 (E-commerce & Operations)',
                    items: [
                      '平台建置與 SOP 導入：主導品牌電商 LUXSHOP 上線，建立供應商開發、商品導入與上架、金流核銷等標準化作業流程。',
                      '節慶行銷與營收實績：規劃並執行雙 11／雙 12 檔期活動，整合品牌行銷資源，兩個月內創造百萬級營收。'
                    ]
                  },
                  {
                    title: '數據追蹤與決策支持 (Data Analytics & Business Intelligence)',
                    items: [
                      '數據追蹤架構：主導 GA4 事件埋設與第一方數據追蹤維度規劃，建立跨情境的成效追蹤基礎。',
                      '管理決策支援：定期產出跨維度數據報告（會員行為、流量來源、訂單歸因等），將複雜數據轉化為可執行的優化建議，支持管理層精準決策。'
                    ]
                  }
                ]}
                showcases={[
                  {
                    title: '新車型上市｜數位購車頁面規劃',
                    highlight: '規劃下訂流程＋追蹤報表，支援迭代優化',
                    image: `${base}showcase-luxgen-order-flow.jpg`
                  },
                  {
                    title: '線上試駕流程優化｜去會員化 × 欄位精簡',
                    highlight: '平均報名 14→2.5 小時，會員轉換達 5.0%',
                    image: `${base}showcase-luxgen-testdrive.jpg`
                  },
                  {
                    title: 'LUXSHOP｜雙 11／雙 12 檔期活動',
                    highlight: '整合品牌行銷與供應商資源，創造百萬營收',
                    image: `${base}showcase-luxshop-campaign.jpg`
                  }
                ]}
              />
            </div>

            <div id="vocus">
              {/* Vocus */}
              <WorkExperience
                company="新銳數位股份有限公司（方格子 vocus）"
                logo={`${base}logo-vocus.jpeg`}
                position="Creator Acquisition & Launch Manager"
                period="三月 2022 - 十月 2023"
                location="Remotely"
                responsibilities={[
                  {
                    title: '數據驅動的成長策略與廣告漏斗優化 (Growth & Ad-Performance)',
                    items: [
                      '千萬級流量獲取：主導 Google、Meta 廣告之長期增長漏斗建立，透過 A/B Test 持續優化受眾分眾與再行銷名單，帶領平台單月不重複訪客（UU）由 700 萬突破至 1,000 萬。',
                      '預算管理與轉化提升：負責行銷預算分配與 CPC/CPA/ROAS 監控，在維持獲客成本的前提下，實現 ROAS > 100% 的有利投放成效。'
                    ]
                  },
                  {
                    title: '創作者獲取、孵化與 0-1 挖掘系統 (Creator Acquisition & Launch)',
                    items: [
                      '潛力標的挖掘系統（0 to 1）：建立創作者分級與評估機制，將主觀判斷轉化為可執行的數據 SOP；透過早期成長率與受眾黏著指標，識別高潛力素人，提升孵化效率。',
                      '爆發式增長實績：策劃「財經主題展」等 Bundle 主題展企劃，以最小資源達成規模綜效；成功帶領素人創作者「邏輯投資」於 1 個月內達成訂閱營收 +7,310% 成長。'
                    ]
                  },
                  {
                    title: '跨部門協作、異業合作與團隊領導 (Leadership & Collaboration)',
                    items: [
                      '團隊領導與 OKR 推進：帶領 2–3 人行銷團隊，制定季度 OKR，並負責行銷預算控管與成效追蹤，確保策略落地與目標達成。',
                      'B2B 異業合作：跨產業策劃合作專案，與「臺灣吧」共同推出《BEERU NFT》，打造最有臺味的 NFT，預售 30 分鐘內售出目標一半，成功引爆話題與轉換。'
                    ]
                  }
                ]}
                showcases={[
                  {
                    title: 'Potential IP｜邏輯投資',
                    highlight: '行銷介入後，單月訂閱 GMV 成長 +7,310%',
                    image: `${base}showcase-vocus-logic-invest.jpg`,
                    link: 'https://vocus.cc/salon/6453433ffd897800018c4efa/about',
                    linkText: '邏輯投資'
                  },
                  {
                    title: '主題展｜叮咚！你的財務小幫手已上線',
                    highlight: '策劃主題展與流量配置，參展 SKU 平均 GMV 成長 > 200%',
                    image: `${base}showcase-vocus-financial-event.jpg`,
                    link: 'https://vocus.cc/event/financial-bot',
                    linkText: '叮咚！你的財務小幫手已上線'
                  },
                  {
                    title: 'B2B 異業合作｜方格子 × 臺灣吧《BEERU NFT》',
                    highlight: '打造最有臺味 NFT，預售 30 分鐘內售出目標 50%',
                    image: `${base}showcase-vocus-beeru-nft.jpg`,
                    link: 'https://vocus.cc/vocuverse/collections/BEERU',
                    linkText: 'BEERU NFT'
                  }
                ]}
                additionalLinks={[
                  {
                    text: 'SEO 文章 - 如何成為人氣 blogger：Blogger 經營方法大公開',
                    url: 'https://vocus.cc/article/624d2ae0fd89780001aa03da'
                  },
                  {
                    text: '聯名懶人包說明文章 - 方格子把臺灣吧黑啤 NFT 化了！限量 500 個 1/1 BEERU NFT，超 Q 畫風與滿滿臺味元素！',
                    url: 'https://vocus.cc/article/628668defd89780001274586'
                  },
                  {
                    text: '策展活動頁 - 小資財經月｜精選百元以下優質財經專題，擺脫窮忙，學習聰明投資術！',
                    url: 'https://vocus.cc/article/6413ea0bfd89780001be31b4'
                  },
                  {
                    text: '官方線上工作坊（主講人） -【 vocus 創作者工作坊 #2 】透過數位工具，經營更不費力！',
                    url: 'https://www.youtube.com/watch?v=AaSkTK3tmmY'
                  }
                ]}
              />
            </div>

            <div id="vpon">
              {/* Vpon */}
              <WorkExperience
                company="Vpon 威朋大數據集團"
                logo={`${base}logo-vpon.jpeg`}
                position="Creative Planner"
                period="十一月 2021 - 二月 2022"
                location="Taipei, Taiwan"
                responsibilities={[
                  {
                    title: '數據導向行銷策略與廣告方案提案 (Data-Driven Strategy)',
                    items: [
                      '品牌數位廣告提案：針對杜蕾斯、ABC-MART 等國際品牌，深入分析行銷目標與痛點，將大數據洞察轉化為可執行的投放策略與受眾規劃，提供從 TA 定義、溝通策略到成效預估的整合型方案建議。'
                    ]
                  },
                  {
                    title: '提案視覺化與業務開發支援 (Sales Enablement)',
                    items: [
                      'Sales Kit / Pitch 支援：負責將數位廣告方案的策略重點結構化、視覺化，產出可直接用於對客簡報的提案內容，協助業務團隊有效溝通方案價值與預期成效、提升提案效率與說服力。'
                    ]
                  }
                ]}
                showcases={[
                  {
                    title: '台灣大幸（加護靈）｜數位行銷提案',
                    highlight: '洞察產品核心價值，將大數據轉化為可落地的投放策略與受眾規劃',
                    image: `${base}showcase-vpon-kakulym.jpg`
                  },
                  {
                    title: 'ABC-MART｜電商數據解決方案服務提案',
                    highlight: '以 GA4 應用情境切入溝通，整合 TA 定義、策略規劃與成效預估',
                    image: `${base}showcase-vpon-abcmart.jpg`
                  },
                  {
                    title: '利潔時（杜蕾斯）｜Data Segments 提案',
                    highlight: '運用第三方數據拆解品牌痛點，分析受眾並收斂出高轉換『黃金 TA』',
                    image: `${base}showcase-vpon-durex.jpg`
                  }
                ]}
              />
            </div>

            <div id="sanmin">
              {/* Sanmin */}
              <WorkExperience
                company="三民書局股份有限公司"
                logo={`${base}logo-sanmin.jpeg`}
                position="行銷企劃"
                period="六月 2020 - 十一月 2021"
                location="Taipei, Taiwan"
                responsibilities={[
                  {
                    title: '內容行銷 (Content Marketing)',
                    items: [
                      '行銷企劃與落地：針對新書進行內容行銷規劃，拆解賣點與溝通主軸，完成行銷佈局與推廣落地，提升書籍曝光與銷售轉換。'
                    ]
                  },
                  {
                    title: '通路營運與銷量增長 (E-commerce & Channel Management)',
                    items: [
                      '通路經營與營收成長：負責 momo、讀冊等大型電商通路經營與採購溝通，包含曝光資源爭取與銷售推進，帶動兩大通路隔年同期業績皆達 30%+ 成長。',
                      '通路議價與獨家佈局：爭取通路獨家合作版本，透過專屬贈品與版位交換最大化銷量。案例：《李洋－夢想前場》momo／博客來雙通路合作，於預購階段即鎖定總印刷量 8 成訂單。'
                    ]
                  },
                  {
                    title: '品牌整合行銷與異業資源交換 (Partnership & Integrated Marketing)',
                    items: [
                      '異業合作開發：創下公司首例「互惠行銷」模式，以書腰版面資源交換「得恩堂眼鏡」等品牌有價商品贊助，有效降低行銷成本並擴大品牌觸及。'
                    ]
                  }
                ]}
                showcases={[
                  {
                    title: '《夢想前場：李洋》｜李洋',
                    highlight: '預購階段即鎖定總印刷量 80% 訂單，並談成 momo／博客來獨家合作版本',
                    image: `${base}showcase-sanmin-liyang.jpg`
                  },
                  {
                    title: '《與山的一支獨舞》｜林雋',
                    highlight: '素人作家新書上市首週登上博客來分類榜 Top 4，並完成全台巡迴 5 場活動＋2 場展覽落地',
                    image: `${base}showcase-sanmin-mountain-book.jpg`
                  },
                  {
                    title: '《保養，從肌本做起》｜趙昭明',
                    highlight: '聚焦女性／健康媒體投放策略，創造大量 Earned Media 曝光，並與熱門 KOL：Astor、朱家瑜、柳燕、小日刀口 合作宣傳擴散聲量',
                    image: `${base}showcase-sanmin-skincare-book.jpg`
                  }
                ]}
              />
            </div>
          </div>
        </section>

        {/* Skills */}
        <section className="space-y-6" id="skills">
          <div className="flex items-center gap-3 mb-6">
            <span className="text-2xl">🛠️</span>
            <h2 className="text-2xl text-gray-900">技能</h2>
          </div>
          <div className="space-y-4">
            <div className="border-l-4 border-gray-300 pl-6 py-2">
              <h3 className="font-medium text-gray-900 mb-2">語言能力</h3>
              <ul className="space-y-3 text-sm text-gray-600">
                <li><strong className="text-gray-900">中文</strong> - 母語者</li>
                <li><strong className="text-gray-900">臺語</strong> - 母語者</li>
                <li><strong className="text-gray-900">英文</strong> - 精通，在英語系國家生活一年</li>
              </ul>
            </div>
            <div className="border-l-4 border-gray-300 pl-6 py-2">
              <h3 className="font-medium text-gray-900 mb-2">證照</h3>
              <ul className="space-y-3 text-sm text-gray-600">
                <li>丙級會計事務技術士</li>
                <li>會計事務資訊技術士</li>
                <li>Google Analytics (分析) 認證</li>
              </ul>
            </div>
            <div className="border-l-4 border-gray-300 pl-6 py-2">
              <h3 className="font-medium text-gray-900 mb-2">擅長工具</h3>
              <div className="space-y-4 text-sm text-gray-600">
                <div>
                  <div className="text-gray-900 mb-1">行銷工具</div>
                  <div className="text-xs">GA4, Meta Ads Manager, Google Ads, SEO</div>
                </div>
                <div>
                  <div className="text-gray-900 mb-1">文書處理</div>
                  <div className="text-xs">Google Workplace, Microsoft Office</div>
                </div>
                <div>
                  <div className="text-gray-900 mb-1">AI 應用</div>
                  <div className="text-xs">ChatGPT, Google NotebookLM, Google Gemini, Claude, Gamma, Figma Make</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Education */}
        <section className="space-y-6" id="education">
          <div className="flex items-center gap-3 mb-6">
            <span className="text-2xl">🎓</span>
            <h2 className="text-2xl text-gray-900">學歷</h2>
          </div>
          <div className="space-y-4">
            <div className="border-l-4 border-gray-300 pl-6 py-2">
              <h3 className="font-medium text-gray-900 mb-2">國立虎尾科技大學</h3>
              <p className="text-sm text-gray-600">企業管理系</p>
              <p className="text-xs text-gray-500">2014 年 9 月 ~ 2018 年 6 月</p>
            </div>
            <div className="border-l-4 border-gray-300 pl-6 py-2">
              <h3 className="font-medium text-gray-900 mb-2">臺中市立臺中家商</h3>
              <p className="text-sm text-gray-600">商業經營科</p>
              <p className="text-xs text-gray-500">2011 年 9 月 ~ 2014 年 6 月</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
