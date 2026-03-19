import { useState } from 'react';

export function About() {
  const [mbtiOpen, setMbtiOpen] = useState(false);
  const [pointsOpen, setPointsOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="border-b border-gray-200 py-12 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <div className="flex justify-center mb-6">
            <svg className="w-24 h-24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="16" x2="12" y2="12" />
              <line x1="12" y1="8" x2="12.01" y2="8" />
            </svg>
          </div>
          <h1 className="text-4xl text-gray-900 mb-4">關於我</h1>
          <p className="text-sm text-gray-500 italic">ABOUT ME / 關於我 /</p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-[280px_1fr] gap-16">
          {/* Left Sidebar */}
          <aside className="space-y-4">
            <div className="text-sm font-medium text-gray-900 mb-6">
              📝 更多打開 Fresh 的方式（?!）
            </div>

            {/* MBTI */}
            <div className="border border-gray-200">
              <button
                onClick={() => setMbtiOpen(!mbtiOpen)}
                className="w-full px-4 py-3 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
              >
                <span className="text-sm text-gray-900">關於我的 MBTI</span>
                <span className="text-gray-400">{mbtiOpen ? '▼' : '▶'}</span>
              </button>
              {mbtiOpen && (
                <div className="px-4 pb-4 pt-2 text-sm text-gray-700 leading-relaxed border-t border-gray-100">
                  <p className="mb-3"><strong>測驗結果：ESFJ</strong></p>
                  <div className="space-y-2 text-xs">
                    <div className="flex gap-2">
                      <span className="flex-shrink-0">•</span>
                      <p className="text-gray-600">具體、實事求是，信賴詳盡而實際的資料。</p>
                    </div>
                    <div className="flex gap-2">
                      <span className="flex-shrink-0">•</span>
                      <p className="text-gray-600">利他主義者，天生熱情而禮貌。</p>
                    </div>
                    <div className="flex gap-2">
                      <span className="flex-shrink-0">•</span>
                      <p className="text-gray-600">注重團隊協作，與同事、客戶和上下游供應鏈保持友好、互助、相互鼓勵的合作共贏關係。</p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Points */}
            <div className="border border-gray-200">
              <button
                onClick={() => setPointsOpen(!pointsOpen)}
                className="w-full px-4 py-3 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
              >
                <span className="text-sm text-gray-900">關於我可能讓你很意外的 Point！</span>
                <span className="text-gray-400">{pointsOpen ? '▼' : '▶'}</span>
              </button>
              {pointsOpen && (
                <div className="px-4 pb-4 pt-2 text-xs text-gray-700 leading-relaxed space-y-2 border-t border-gray-100">
                  <div className="flex gap-2">
                    <span className="flex-shrink-0">•</span>
                    <div>
                      <p className="text-gray-900 mb-1"><strong>流著會計血液的行銷腦</strong></p>
                      <p className="text-gray-600">學了 7 年會計，曾任上市櫃公司會計助理。對「錢」與「數字」特別敏感，也因此習慣用數據拆解行銷成效。</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <span className="flex-shrink-0">•</span>
                    <div>
                      <p className="text-gray-900 mb-1"><strong>簡報 & Pitch 專業戶</strong></p>
                      <p className="text-gray-600">大學時曾受邀開設常態性簡報課；也曾製作過知名廣告代理商的年度 Sales Kit，擅長把複雜資訊整理成一頁就懂的提案。</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <span className="flex-shrink-0">•</span>
                    <div>
                      <p className="text-gray-900 mb-1"><strong>有點失敗的連任公關（？）</strong></p>
                      <p className="text-gray-600">大學連任四年班上公關，辦了無數場大型聯誼，卻沒有湊成任何一對（誤），但至少活動執行與協調能力，是真材實料練出來的。</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <span className="flex-shrink-0">•</span>
                    <div>
                      <p className="text-gray-900 mb-1"><strong>運動白痴，卻打敗奧運冠軍李洋</strong></p>
                      <p className="text-gray-600">出版社時期曾協助李洋行銷自傳，拍攝行銷素材時臨時起意比賽「疊羽毛球」，獲得壓倒性勝利，大概是我人生少數運動成就。</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </aside>

          {/* Right Content */}
          <div className="space-y-16">
            {/* Section 1 */}
            <section className="bg-gray-50 p-8 space-y-5 text-gray-700 leading-loose">
              <p>👋 Hi，我是 Fresh！一個「流著會計血液」、著迷於數據，卻始終對世界保持「新鮮感」的數位行銷人。</p>
              <p>五年多的行銷生涯裡，我習慣用數字說話，也始終相信行銷的本質，是創造價值，邀請你來更認識我 ↓</p>
            </section>

            {/* Section 2 */}
            <section className="space-y-5 text-gray-700 leading-loose">
              <h3 className="text-2xl text-gray-900 mb-6">Fresh —— 不只是名字，更是自我定位</h3>
              <p>
                很多人第一次聽到我叫 Fresh，第一個反應通常是從內容出發，用數據賦能覺得很奇怪，但其實這個名字源自我的中文名字「欣萱」。高中時，某位摯友在一次玩笑中說：「欣萱念很快就變成新鮮耶！可以叫妳 Fresh 嗎？」那一刻成了我成長過程中很重要的轉捩點，也讓我開始思考自己想成為什麼樣的人。
              </p>
              <p>
                Fresh 在劍橋詞典中的意思是 <span className="text-red-600 italic">" new or different "</span>，也是至今我仍覺得最貼切的自我定位。高中念商業經營科，大學就讀企業管理系，前前後後學了將近 7 年會計，本來可以順理成章走進穩定的財會領域。但大學畢業後，我選擇去美國與澳洲 GAP YEAR，那段時間讓我意識到：人生或許可以擁抱更多可能。也因此回台後，我踏上了從藝文標案、傳統出版，到互聯網新創、再到電動車產業的「跨界之旅」。
              </p>
            </section>

            {/* Section 3 */}
            <section className="space-y-5 text-gray-700 leading-loose">
              <h3 className="text-2xl text-gray-900 mb-6">從內容出發，用數據賦能</h3>
              <p>
                我在 <a href="https://www.sanmin.com.tw/" target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">三民書局</a> 學會如何為一本好書「定錨」，並透過內容行銷擴散作者與書籍知名度，進而帶動銷量；在 <a href="https://www.vpon.com/zh-hant/" target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">Vpon 威朋</a> 看見大數據背後的廣告運作邏輯，也開始建立對數據與投放之間關係的理解；並在 <a href="https://vocus.cc/become_creator" target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">方格子 vocus</a> 迎來職涯的關鍵跳躍——學會以數據導向思維推進數位行銷策略，並帶領團隊實現單月 GMV 成長與千萬級流量。我逐漸發現：最好的行銷不是盲目投放，而是像投資精準標的一樣，透過數據持續優化，讓每一分預算都發揮最大價值。
              </p>
            </section>

            {/* Section 4 */}
            <section className="space-y-5 text-gray-700 leading-loose">
              <h3 className="text-2xl text-gray-900 mb-6">現階段：在納智捷（LUXGEN）實踐數位轉型</h3>
              <p>
                我的現職品牌雖屬傳統產業，卻販售最前沿的科技產品——電動車。這樣的交界碰撞，使數位轉型成為必然；而我所屬團隊也成功落地全線上購車下訂模式，並推動精品配件線上購的實績。在過程中，我專注於全線上購車與試駕流程的轉換與優化，透過流程設計與數據分析，降低使用者的決策門檻，提升整體轉換效率。
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}